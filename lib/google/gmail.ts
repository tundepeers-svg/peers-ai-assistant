/**
 * Gmail Service
 *
 * Provides Gmail API access using existing Google OAuth authentication
 * Reuses the authentication pattern from calendar.ts
 */

import { google } from "googleapis";
import { createClient } from "@/lib/supabase/server";
import { oauth2Client } from "@/lib/google/client";

/**
 * Get authenticated Gmail client
 * Reuses existing Google OAuth tokens from google_accounts table
 */
export async function getGoogleGmailClient() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated.");
  }

  const { data: account, error } = await supabase
    .from("google_accounts")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error || !account) {
    throw new Error("Google account not connected.");
  }

  const client = oauth2Client();

  client.setCredentials({
    access_token: account.access_token,
    refresh_token: account.refresh_token,
    expiry_date: account.expiry_date ?? undefined,
  });

  return google.gmail({
    version: "v1",
    auth: client,
  });
}

/**
 * Gmail Message Types
 */

export type GmailMessage = {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  to: string[];
  date: Date;
  snippet: string;
  isUnread: boolean;
  hasAttachment: boolean;
  labels: string[];
};

export type GmailMessageDetail = GmailMessage & {
  body: string;
  bodyHtml?: string;
  cc?: string[];
  bcc?: string[];
  replyTo?: string;
  attachments?: {
    filename: string;
    mimeType: string;
    size: number;
    attachmentId: string;
  }[];
};

export type GmailDraft = {
  id: string;
  message: GmailMessage;
};

export type GmailThread = {
  id: string;
  messages: GmailMessage[];
  snippet: string;
};

/**
 * Parse email headers from Gmail API response
 */
function parseHeaders(headers: { name: string; value: string }[] = []) {
  const result: Record<string, string> = {};
  headers.forEach((header) => {
    result[header.name.toLowerCase()] = header.value;
  });
  return result;
}

/**
 * Extract email address from header value
 * Handles formats like: "John Doe <john@example.com>" or "john@example.com"
 */
function extractEmail(headerValue: string): string {
  const match = headerValue.match(/<(.+?)>/);
  return match ? match[1] : headerValue;
}

/**
 * Extract all email addresses from header value
 */
function extractEmails(headerValue: string): string[] {
  if (!headerValue) return [];
  return headerValue
    .split(",")
    .map((email) => extractEmail(email.trim()))
    .filter(Boolean);
}

/**
 * Decode base64url encoded string
 */
function decodeBase64Url(data: string): string {
  const base64 = data.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(base64, "base64").toString("utf-8");
}

/**
 * Parse Gmail message to simplified format
 */
function parseMessage(
  message: {
    id: string;
    threadId: string;
    internalDate: string;
    snippet?: string;
    labelIds?: string[];
    payload?: {
      headers?: { name: string; value: string }[];
      body?: { data?: string };
      parts?: {
        mimeType: string;
        filename?: string;
        body?: { data?: string; size?: number; attachmentId?: string };
        parts?: unknown[];
      }[];
    };
  },
  includeBody = false
): GmailMessage | GmailMessageDetail {
  const headers = parseHeaders(message.payload?.headers);

  const baseMessage: GmailMessage = {
    id: message.id,
    threadId: message.threadId,
    subject: headers.subject || "(No Subject)",
    from: extractEmail(headers.from || ""),
    to: extractEmails(headers.to || ""),
    date: new Date(parseInt(message.internalDate)),
    snippet: message.snippet || "",
    isUnread: message.labelIds?.includes("UNREAD") || false,
    hasAttachment:
      message.payload?.parts?.some(
        (part: any) => part.filename && part.filename.length > 0
      ) || false,
    labels: message.labelIds || [],
  };

  if (!includeBody) {
    return baseMessage;
  }

  // Extract body and attachments for detailed view
  let body = "";
  let bodyHtml = "";
  const attachments: {
    filename: string;
    mimeType: string;
    size: number;
    attachmentId: string;
  }[] = [];

  function extractParts(
    parts: {
      mimeType: string;
      filename?: string;
      body?: { data?: string; size?: number; attachmentId?: string };
      parts?: unknown[];
    }[] = []
  ) {
    for (const part of parts) {
      if (part.mimeType === "text/plain" && part.body?.data) {
        body = decodeBase64Url(part.body.data);
      } else if (part.mimeType === "text/html" && part.body?.data) {
        bodyHtml = decodeBase64Url(part.body.data);
      } else if (
        part.filename &&
        part.body?.attachmentId &&
        part.body?.size
      ) {
        attachments.push({
          filename: part.filename,
          mimeType: part.mimeType,
          size: part.body.size,
          attachmentId: part.body.attachmentId,
        });
      }

      if (part.parts) {
        extractParts(
          part.parts as {
            mimeType: string;
            filename?: string;
            body?: { data?: string; size?: number; attachmentId?: string };
            parts?: unknown[];
          }[]
        );
      }
    }
  }

  // Handle different message structures
  if (message.payload?.body?.data) {
    body = decodeBase64Url(message.payload.body.data);
  } else if (message.payload?.parts) {
    extractParts(message.payload.parts);
  }

  return {
    ...baseMessage,
    body: body || message.snippet || "",
    bodyHtml: bodyHtml || undefined,
    cc: extractEmails(headers.cc || ""),
    bcc: extractEmails(headers.bcc || ""),
    replyTo: headers["reply-to"] || undefined,
    attachments: attachments.length > 0 ? attachments : undefined,
  };
}

/**
 * Get unread email count
 */
export async function getUnreadCount(): Promise<number> {
  const gmail = await getGoogleGmailClient();

  const response = await gmail.users.messages.list({
    userId: "me",
    labelIds: ["INBOX", "UNREAD"],
    maxResults: 1, // We only need the count
  });

  return response.data.resultSizeEstimate || 0;
}

/**
 * List messages with optional filters
 */
export async function listMessages(options?: {
  maxResults?: number;
  query?: string;
  labelIds?: string[];
  pageToken?: string;
}): Promise<{
  messages: GmailMessage[];
  nextPageToken?: string;
  resultSizeEstimate: number;
}> {
  const gmail = await getGoogleGmailClient();

  const response = await gmail.users.messages.list({
    userId: "me",
    maxResults: options?.maxResults || 20,
    q: options?.query,
    labelIds: options?.labelIds || ["INBOX"],
    pageToken: options?.pageToken,
  });

  const messages = [];

  if (response.data.messages) {
    for (const msg of response.data.messages) {
      if (!msg.id) continue;

      const fullMessage = await gmail.users.messages.get({
        userId: "me",
        id: msg.id,
        format: "metadata",
        metadataHeaders: ["From", "To", "Subject", "Date"],
      });

      if (
        fullMessage.data.id &&
        fullMessage.data.threadId &&
        fullMessage.data.internalDate
      ) {
        messages.push(
          parseMessage(
            fullMessage.data as {
              id: string;
              threadId: string;
              internalDate: string;
              snippet?: string;
              labelIds?: string[];
              payload?: {
                headers?: { name: string; value: string }[];
                body?: { data?: string };
                parts?: {
                  mimeType: string;
                  filename?: string;
                  body?: {
                    data?: string;
                    size?: number;
                    attachmentId?: string;
                  };
                  parts?: unknown[];
                }[];
              };
            }
          ) as GmailMessage
        );
      }
    }
  }

  return {
    messages,
    nextPageToken: response.data.nextPageToken || undefined,
    resultSizeEstimate: response.data.resultSizeEstimate || 0,
  };
}

/**
 * Get a single message by ID with full details
 */
export async function getMessage(
  messageId: string
): Promise<GmailMessageDetail> {
  const gmail = await getGoogleGmailClient();

  const response = await gmail.users.messages.get({
    userId: "me",
    id: messageId,
    format: "full",
  });

  if (
    !response.data.id ||
    !response.data.threadId ||
    !response.data.internalDate
  ) {
    throw new Error("Invalid message response from Gmail API");
  }

  return parseMessage(
    response.data as {
      id: string;
      threadId: string;
      internalDate: string;
      snippet?: string;
      labelIds?: string[];
      payload?: {
        headers?: { name: string; value: string }[];
        body?: { data?: string };
        parts?: {
          mimeType: string;
          filename?: string;
          body?: { data?: string; size?: number; attachmentId?: string };
          parts?: unknown[];
        }[];
      };
    },
    true
  ) as GmailMessageDetail;
}

/**
 * Search messages
 */
export async function searchMessages(
  query: string,
  maxResults = 10
): Promise<GmailMessage[]> {
  const result = await listMessages({
    query,
    maxResults,
  });

  return result.messages;
}

/**
 * Get inbox summary for AI assistant
 */
export async function getInboxSummary(maxMessages = 5): Promise<{
  unreadCount: number;
  recentMessages: GmailMessage[];
  importantMessages: GmailMessage[];
}> {
  // Get unread count
  const unreadCount = await getUnreadCount();

  // Get recent messages
  const recentResponse = await listMessages({
    maxResults: maxMessages,
    labelIds: ["INBOX"],
  });

  // Get important unread messages
  const importantResponse = await listMessages({
    maxResults: maxMessages,
    labelIds: ["INBOX", "IMPORTANT", "UNREAD"],
  });

  return {
    unreadCount,
    recentMessages: recentResponse.messages,
    importantMessages: importantResponse.messages,
  };
}

/**
 * Mark message as read/unread
 */
export async function markAsRead(messageId: string): Promise<void> {
  const gmail = await getGoogleGmailClient();

  await gmail.users.messages.modify({
    userId: "me",
    id: messageId,
    requestBody: {
      removeLabelIds: ["UNREAD"],
    },
  });
}

export async function markAsUnread(messageId: string): Promise<void> {
  const gmail = await getGoogleGmailClient();

  await gmail.users.messages.modify({
    userId: "me",
    id: messageId,
    requestBody: {
      addLabelIds: ["UNREAD"],
    },
  });
}

/**
 * Create email MIME message
 */
function createMimeMessage(options: {
  to: string[];
  subject: string;
  body: string;
  from?: string;
  cc?: string[];
  bcc?: string[];
  replyTo?: string;
  inReplyTo?: string;
  references?: string;
}): string {
  const headers = [
    `To: ${options.to.join(", ")}`,
    `Subject: ${options.subject}`,
    ...(options.cc ? [`Cc: ${options.cc.join(", ")}`] : []),
    ...(options.bcc ? [`Bcc: ${options.bcc.join(", ")}`] : []),
    ...(options.replyTo ? [`Reply-To: ${options.replyTo}`] : []),
    ...(options.inReplyTo ? [`In-Reply-To: ${options.inReplyTo}`] : []),
    ...(options.references ? [`References: ${options.references}`] : []),
    `Content-Type: text/plain; charset=utf-8`,
    `MIME-Version: 1.0`,
  ];

  const message = [...headers, "", options.body].join("\r\n");

  return Buffer.from(message).toString("base64url");
}

/**
 * Send an email
 */
export async function sendEmail(options: {
  to: string[];
  subject: string;
  body: string;
  cc?: string[];
  bcc?: string[];
}): Promise<{ id: string; threadId: string }> {
  const gmail = await getGoogleGmailClient();

  const raw = createMimeMessage(options);

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw,
    },
  });

  return {
    id: response.data.id!,
    threadId: response.data.threadId!,
  };
}

/**
 * Reply to an email
 */
export async function replyToEmail(
  messageId: string,
  body: string
): Promise<{ id: string; threadId: string }> {
  const gmail = await getGoogleGmailClient();

  // Get original message to extract thread info
  const original = await getMessage(messageId);

  const raw = createMimeMessage({
    to: [original.from],
    subject: original.subject.startsWith("Re:")
      ? original.subject
      : `Re: ${original.subject}`,
    body,
    inReplyTo: messageId,
    references: messageId,
  });

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw,
      threadId: original.threadId,
    },
  });

  return {
    id: response.data.id!,
    threadId: response.data.threadId!,
  };
}

/**
 * Create a draft email
 */
export async function createDraft(options: {
  to: string[];
  subject: string;
  body: string;
  cc?: string[];
  bcc?: string[];
}): Promise<{ id: string; message: { id: string; threadId: string } }> {
  const gmail = await getGoogleGmailClient();

  const raw = createMimeMessage(options);

  const response = await gmail.users.drafts.create({
    userId: "me",
    requestBody: {
      message: {
        raw,
      },
    },
  });

  return {
    id: response.data.id!,
    message: {
      id: response.data.message?.id!,
      threadId: response.data.message?.threadId!,
    },
  };
}

/**
 * List drafts
 */
export async function listDrafts(): Promise<GmailDraft[]> {
  const gmail = await getGoogleGmailClient();

  const response = await gmail.users.drafts.list({
    userId: "me",
  });

  const drafts: GmailDraft[] = [];

  if (response.data.drafts) {
    for (const draft of response.data.drafts) {
      if (
        draft.message &&
        draft.id &&
        draft.message.id &&
        draft.message.threadId &&
        draft.message.internalDate
      ) {
        const message = parseMessage(
          draft.message as {
            id: string;
            threadId: string;
            internalDate: string;
            snippet?: string;
            labelIds?: string[];
            payload?: {
              headers?: { name: string; value: string }[];
              body?: { data?: string };
              parts?: {
                mimeType: string;
                filename?: string;
                body?: { data?: string; size?: number; attachmentId?: string };
                parts?: unknown[];
              }[];
            };
          }
        ) as GmailMessage;
        drafts.push({
          id: draft.id,
          message,
        });
      }
    }
  }

  return drafts;
}

/**
 * Delete a draft
 */
export async function deleteDraft(draftId: string): Promise<void> {
  const gmail = await getGoogleGmailClient();

  await gmail.users.drafts.delete({
    userId: "me",
    id: draftId,
  });
}

/**
 * Send a draft
 */
export async function sendDraft(draftId: string): Promise<{
  id: string;
  threadId: string;
}> {
  const gmail = await getGoogleGmailClient();

  const response = await gmail.users.drafts.send({
    userId: "me",
    requestBody: {
      id: draftId,
    },
  });

  return {
    id: response.data.id!,
    threadId: response.data.threadId!,
  };
}

export async function getConnectedGoogleEmail(): Promise<string | null> {
  const gmail = await getGoogleGmailClient();

  const profile = await gmail.users.getProfile({
    userId: "me",
  });

  return profile.data.emailAddress || null;
}
