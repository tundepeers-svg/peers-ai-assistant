/**
 * Gmail AI Tools
 *
 * AI-accessible tools for Gmail operations
 * Used by the AI assistant for email management
 */

import { tool } from "ai";
import { z } from "zod";
import {
  getInboxSummary,
  searchMessages,
  getMessage,
  sendEmail,
  replyToEmail,
  createDraft,
  listMessages,
  markAsRead,
} from "@/lib/google/gmail";

/**
 * Get Inbox Summary Tool
 * Provides AI with overview of inbox state
 */
export const getInboxSummaryTool = tool({
  description:
    "Get a summary of the user's Gmail inbox including unread count, recent messages, and important unread messages. Use this when the user asks about their emails or inbox.",
  parameters: z.object({}),
  execute: async () => {
    try {
      const summary = await getInboxSummary(5);

      return {
        success: true,
        unreadCount: summary.unreadCount,
        recentMessages: summary.recentMessages.map((msg) => ({
          id: msg.id,
          from: msg.from,
          subject: msg.subject,
          snippet: msg.snippet,
          date: msg.date.toISOString(),
          isUnread: msg.isUnread,
        })),
        importantMessages: summary.importantMessages.map((msg) => ({
          id: msg.id,
          from: msg.from,
          subject: msg.subject,
          snippet: msg.snippet,
          date: msg.date.toISOString(),
          isUnread: msg.isUnread,
        })),
      };
    } catch (error) {
      console.error("getInboxSummary error:", error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch inbox summary. Gmail may not be connected.",
        unreadCount: 0,
        recentMessages: [],
        importantMessages: [],
      };
    }
  },
});

/**
 * Search Emails Tool
 * Allows AI to search through emails using Gmail query syntax
 */
export const searchEmailsTool = tool({
  description:
    "Search the user's Gmail using Gmail query syntax. Returns up to 10 results. Supports queries like 'from:john@example.com', 'subject:meeting', 'is:unread', 'has:attachment', etc.",
  parameters: z.object({
    query: z
      .string()
      .describe(
        "Gmail search query (e.g., 'from:john@example.com subject:report')"
      ),
  }),
  execute: async ({ query }) => {
    const maxResults = 10;
    try {
      const messages = await searchMessages(query, maxResults);

      return {
        success: true,
        count: messages.length,
        messages: messages.map((msg) => ({
          id: msg.id,
          from: msg.from,
          to: msg.to,
          subject: msg.subject,
          snippet: msg.snippet,
          date: msg.date.toISOString(),
          isUnread: msg.isUnread,
          hasAttachment: msg.hasAttachment,
        })),
      };
    } catch (error) {
      console.error("searchEmails error:", error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to search emails. Gmail may not be connected.",
        count: 0,
        messages: [],
      };
    }
  },
});

/**
 * Read Email Tool
 * Retrieves full content of a specific email
 */
export const readEmailTool = tool({
  description:
    "Read the full content of a specific email by its ID. Use this after searching or listing emails to get complete details.",
  parameters: z.object({
    messageId: z.string().describe("The Gmail message ID to read"),
  }),
  execute: async ({ messageId }) => {
    const message = await getMessage(messageId);

    return {
      id: message.id,
      from: message.from,
      to: message.to,
      cc: message.cc,
      subject: message.subject,
      body: message.body,
      date: message.date.toISOString(),
      isUnread: message.isUnread,
      hasAttachment: message.hasAttachment,
      attachments: message.attachments?.map((att) => ({
        filename: att.filename,
        mimeType: att.mimeType,
        size: att.size,
      })),
    };
  },
});

/**
 * List Emails Tool
 * Lists recent emails with optional filters
 */
export const listEmailsTool = tool({
  description:
    "List recent emails from the inbox. Returns 10 recent emails by default. Use searchEmails if you need to filter by unread status or use a custom query.",
  parameters: z.object({}),
  execute: async () => {
    const maxResults = 10;
    const unreadOnly = false;
    try {
      const labelIds = unreadOnly ? ["INBOX", "UNREAD"] : ["INBOX"];

      const result = await listMessages({
        maxResults,
        labelIds,
      });

      return {
        success: true,
        count: result.messages.length,
        totalEstimate: result.resultSizeEstimate,
        messages: result.messages.map((msg) => ({
          id: msg.id,
          from: msg.from,
          subject: msg.subject,
          snippet: msg.snippet,
          date: msg.date.toISOString(),
          isUnread: msg.isUnread,
          hasAttachment: msg.hasAttachment,
        })),
      };
    } catch (error) {
      console.error("listEmails error:", error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to list emails. Gmail may not be connected.",
        count: 0,
        totalEstimate: 0,
        messages: [],
      };
    }
  },
});

/**
 * Send Email Tool
 * Composes and sends a new email
 */
export const sendEmailTool = tool({
  description:
    "Send a new email. Use this when the user asks to draft, compose, or send an email.",
  parameters: z.object({
    to: z
      .array(z.string().email())
      .describe("Array of recipient email addresses"),
    subject: z.string().describe("Email subject line"),
    body: z.string().describe("Email body content (plain text)"),
    cc: z
      .array(z.string().email())
      .optional()
      .describe("CC recipients (optional)"),
    bcc: z
      .array(z.string().email())
      .optional()
      .describe("BCC recipients (optional)"),
  }),
  execute: async ({ to, subject, body, cc, bcc }) => {
    const result = await sendEmail({
      to,
      subject,
      body,
      cc,
      bcc,
    });

    return {
      success: true,
      messageId: result.id,
      threadId: result.threadId,
      message: `Email sent successfully to ${to.join(", ")}`,
    };
  },
});

/**
 * Reply to Email Tool
 * Replies to an existing email
 */
export const replyToEmailTool = tool({
  description:
    "Reply to an existing email. Use this when the user wants to respond to an email they've read or mentioned.",
  parameters: z.object({
    messageId: z.string().describe("The ID of the message to reply to"),
    body: z.string().describe("Reply message body (plain text)"),
  }),
  execute: async ({ messageId, body }) => {
    const result = await replyToEmail(messageId, body);

    return {
      success: true,
      messageId: result.id,
      threadId: result.threadId,
      message: "Reply sent successfully",
    };
  },
});

/**
 * Draft Email Tool
 * Creates a draft email without sending
 */
export const draftEmailTool = tool({
  description:
    "Create a draft email without sending it. Use this when the user wants to prepare an email for later or review before sending.",
  parameters: z.object({
    to: z
      .array(z.string().email())
      .describe("Array of recipient email addresses"),
    subject: z.string().describe("Email subject line"),
    body: z.string().describe("Email body content (plain text)"),
    cc: z
      .array(z.string().email())
      .optional()
      .describe("CC recipients (optional)"),
    bcc: z
      .array(z.string().email())
      .optional()
      .describe("BCC recipients (optional)"),
  }),
  execute: async ({ to, subject, body, cc, bcc }) => {
    const result = await createDraft({
      to,
      subject,
      body,
      cc,
      bcc,
    });

    return {
      success: true,
      draftId: result.id,
      messageId: result.message.id,
      message: `Draft created successfully for ${to.join(", ")}`,
    };
  },
});

/**
 * Mark as Read Tool
 * Marks an email as read
 */
export const markEmailAsReadTool = tool({
  description:
    "Mark an email as read. Use this when the user wants to mark messages as read after reviewing them.",
  parameters: z.object({
    messageId: z.string().describe("The ID of the message to mark as read"),
  }),
  execute: async ({ messageId }) => {
    await markAsRead(messageId);

    return {
      success: true,
      message: "Email marked as read",
    };
  },
});
