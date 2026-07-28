# Gmail Integration for Peers AI Executive OS

## Overview

Complete Gmail integration providing AI-accessible email management capabilities including reading, searching, sending, replying, and drafting emails.

## Architecture

```
lib/google/
├── client.ts           # Shared OAuth2 client (existing)
├── calendar.ts         # Calendar service (existing)
└── gmail.ts            # Gmail service (NEW)

lib/ai/tools/
└── gmail-tools.ts      # AI-accessible Gmail tools (NEW)

app/api/gmail/
├── unread-count/       # API route for dashboard stats
└── inbox-summary/      # API route for inbox overview
```

---

## Gmail Service (`lib/google/gmail.ts`)

### Core Functions

#### Authentication

```typescript
getGoogleGmailClient(): Promise<gmail_v1.Gmail>
```
- Reuses existing Google OAuth from `google_accounts` table
- Returns authenticated Gmail API client
- Throws error if user not authenticated or Google not connected

---

### Reading & Listing

#### Get Unread Count
```typescript
getUnreadCount(): Promise<number>
```
Returns total number of unread emails in inbox.

**Usage:**
```typescript
const count = await getUnreadCount();
console.log(`You have ${count} unread emails`);
```

---

#### List Messages
```typescript
listMessages(options?: {
  maxResults?: number;
  query?: string;
  labelIds?: string[];
  pageToken?: string;
}): Promise<{
  messages: GmailMessage[];
  nextPageToken?: string;
  resultSizeEstimate: number;
}>
```

**Options:**
- `maxResults` - Number of messages to return (default: 20)
- `query` - Gmail search query syntax
- `labelIds` - Filter by labels (e.g., ["INBOX", "UNREAD"])
- `pageToken` - For pagination

**Example:**
```typescript
// Get 10 most recent inbox messages
const { messages } = await listMessages({ maxResults: 10 });

// Get unread messages only
const { messages } = await listMessages({
  labelIds: ["INBOX", "UNREAD"],
  maxResults: 20
});
```

---

#### Get Message
```typescript
getMessage(messageId: string): Promise<GmailMessageDetail>
```

Returns full message details including body, attachments, and headers.

**Example:**
```typescript
const message = await getMessage("msg_abc123");
console.log(message.subject);
console.log(message.body);
console.log(message.attachments);
```

---

#### Search Messages
```typescript
searchMessages(query: string, maxResults?: number): Promise<GmailMessage[]>
```

Search using Gmail query syntax.

**Query Examples:**
```typescript
// From specific sender
await searchMessages("from:john@example.com");

// Unread with attachments
await searchMessages("is:unread has:attachment");

// Subject contains "invoice"
await searchMessages("subject:invoice");

// Date range
await searchMessages("after:2024/01/01 before:2024/02/01");

// Combined
await searchMessages("from:client@example.com subject:proposal is:unread");
```

---

#### Get Inbox Summary
```typescript
getInboxSummary(maxMessages?: number): Promise<{
  unreadCount: number;
  recentMessages: GmailMessage[];
  importantMessages: GmailMessage[];
}>
```

AI-optimized summary for quick inbox overview.

**Example:**
```typescript
const summary = await getInboxSummary(5);
console.log(`${summary.unreadCount} unread emails`);
console.log("Recent:", summary.recentMessages);
console.log("Important:", summary.importantMessages);
```

---

### Sending & Replying

#### Send Email
```typescript
sendEmail(options: {
  to: string[];
  subject: string;
  body: string;
  cc?: string[];
  bcc?: string[];
}): Promise<{ id: string; threadId: string }>
```

**Example:**
```typescript
const result = await sendEmail({
  to: ["john@example.com", "jane@example.com"],
  subject: "Meeting Follow-up",
  body: "Thank you for attending...",
  cc: ["manager@example.com"]
});

console.log(`Email sent: ${result.id}`);
```

---

#### Reply to Email
```typescript
replyToEmail(messageId: string, body: string): Promise<{
  id: string;
  threadId: string;
}>
```

Automatically adds "Re:" prefix and maintains thread context.

**Example:**
```typescript
const reply = await replyToEmail("msg_abc123", "Thanks for your email...");
console.log(`Reply sent in thread: ${reply.threadId}`);
```

---

### Drafts

#### Create Draft
```typescript
createDraft(options: {
  to: string[];
  subject: string;
  body: string;
  cc?: string[];
  bcc?: string[];
}): Promise<{ id: string; message: { id: string; threadId: string } }>
```

**Example:**
```typescript
const draft = await createDraft({
  to: ["client@example.com"],
  subject: "Project Proposal",
  body: "Please find attached..."
});

console.log(`Draft created: ${draft.id}`);
```

---

#### List Drafts
```typescript
listDrafts(): Promise<GmailDraft[]>
```

---

#### Send Draft
```typescript
sendDraft(draftId: string): Promise<{ id: string; threadId: string }>
```

---

#### Delete Draft
```typescript
deleteDraft(draftId: string): Promise<void>
```

---

### Message Management

#### Mark as Read
```typescript
markAsRead(messageId: string): Promise<void>
```

---

#### Mark as Unread
```typescript
markAsUnread(messageId: string): Promise<void>
```

---

## Type Definitions

```typescript
type GmailMessage = {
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

type GmailMessageDetail = GmailMessage & {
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

type GmailDraft = {
  id: string;
  message: GmailMessage;
};
```

---

## AI Tools (`lib/ai/tools/gmail-tools.ts`)

### Available Tools

1. **getInboxSummary** - Overview of inbox state
2. **searchEmails** - Search with Gmail query syntax
3. **readEmail** - Get full email content
4. **listEmails** - List recent emails with filters
5. **sendGmail** - Send new email
6. **replyToEmail** - Reply to existing email
7. **draftEmail** - Create draft without sending
8. **markEmailAsRead** - Mark email as read

### Tool Parameters

All tools use Zod schemas for validation:

```typescript
// Example: Send Email Tool
sendEmailTool({
  to: ["user@example.com"],
  subject: "Hello",
  body: "Message content",
  cc: ["cc@example.com"],  // optional
  bcc: ["bcc@example.com"] // optional
})
```

---

## API Routes

### Unread Count
**GET** `/api/gmail/unread-count`

Returns:
```json
{
  "success": true,
  "count": 12
}
```

**Used by:** Executive Dashboard stats

---

### Inbox Summary
**GET** `/api/gmail/inbox-summary?maxMessages=5`

Returns:
```json
{
  "success": true,
  "data": {
    "unreadCount": 12,
    "recentMessages": [...],
    "importantMessages": [...]
  }
}
```

---

## Dashboard Integration

### StatsGrid Component

Automatically fetches real unread count:

```tsx
<StatsGrid />
// Displays real Gmail unread count if Google connected
// Falls back to demo data if not connected
```

**Implementation:**
```typescript
useEffect(() => {
  async function fetchUnreadCount() {
    const response = await fetch("/api/gmail/unread-count");
    const result = await response.json();
    if (result.success) {
      setUnreadEmails(result.count);
    }
  }
  fetchUnreadCount();
}, []);
```

---

## AI Assistant Usage

### System Prompt

The AI assistant knows about Gmail capabilities:

```
When user asks about emails:
1. Start with getInboxSummary for context
2. Search or list specific emails if needed
3. Read full content only when requested
4. Use sendGmail to send emails
5. Use replyToEmail to reply
```

### Example Conversations

**User:** "What's in my inbox?"
**AI:** Uses `getInboxSummary` → Shows unread count, recent, and important emails

**User:** "Show me emails from john@example.com about the project"
**AI:** Uses `searchEmails("from:john@example.com subject:project")`

**User:** "Read the first email"
**AI:** Uses `readEmail(messageId)` → Shows full content

**User:** "Reply saying I'll review it today"
**AI:** Uses `replyToEmail(messageId, body)`

**User:** "Draft an email to client@example.com about the proposal"
**AI:** Uses `draftEmail({ to, subject, body })`

---

## Gmail Query Syntax

Supported operators:

- `from:` - Sender email
- `to:` - Recipient email
- `subject:` - Subject contains
- `has:attachment` - Has attachments
- `is:unread` - Unread messages
- `is:read` - Read messages
- `is:important` - Important messages
- `is:starred` - Starred messages
- `after:YYYY/MM/DD` - After date
- `before:YYYY/MM/DD` - Before date
- `newer_than:Xd` - Within X days
- `older_than:Xd` - Older than X days

**Combine with AND:**
```
from:john@example.com is:unread has:attachment
```

---

## Error Handling

All functions throw errors when:
- User not authenticated
- Google account not connected
- Gmail API returns error
- Invalid message ID
- Network errors

**Best Practice:**
```typescript
try {
  const messages = await listMessages();
} catch (error) {
  if (error.message.includes("not connected")) {
    // Prompt user to connect Google account
  } else {
    // Handle other errors
  }
}
```

---

## OAuth Scopes Required

Ensure these scopes are requested during Google OAuth:

```
https://www.googleapis.com/auth/gmail.readonly  # Read emails
https://www.googleapis.com/auth/gmail.modify    # Mark read/unread
https://www.googleapis.com/auth/gmail.compose   # Send/draft emails
```

---

## Security Considerations

1. **Token Storage** - OAuth tokens stored securely in Supabase
2. **Refresh Tokens** - Automatically refreshed by googleapis library
3. **User Isolation** - Each user only accesses their own Gmail
4. **API Limits** - Gmail API has rate limits (respect them)
5. **Sensitive Data** - Email content is sensitive, handle with care

---

## Performance

### Optimization Tips

1. **Batch Reads** - Use `listMessages` instead of multiple `getMessage` calls
2. **Metadata Only** - Use `format: "metadata"` when full body not needed
3. **Pagination** - Use `pageToken` for large result sets
4. **Caching** - Cache unread count for 1-5 minutes on dashboard
5. **Lazy Loading** - Load full email content only when user requests it

### Rate Limits

- Gmail API: 250 quota units per user per second
- Read operations: 1-5 units
- Write operations: 10-25 units
- Consider implementing exponential backoff

---

## Testing

### Manual Testing

```typescript
// Test unread count
const count = await getUnreadCount();

// Test search
const results = await searchMessages("is:unread");

// Test send (use your own email)
await sendEmail({
  to: ["your-email@example.com"],
  subject: "Test Email",
  body: "This is a test"
});
```

### Integration Testing

1. Connect Google account in settings
2. Test in chat: "What's in my inbox?"
3. Test in chat: "Send an email to myself"
4. Check Executive Dashboard shows real unread count

---

## Troubleshooting

### "Google account not connected"
→ User needs to connect Google account in settings

### "User not authenticated"
→ User needs to log in

### "Failed to fetch unread count"
→ Check if Google OAuth tokens are valid
→ Check if Gmail API is enabled in Google Cloud Console

### Wrong email count on dashboard
→ Clear cache and reload
→ Check API route returns correct data

---

## Future Enhancements

- [ ] Attachment download support
- [ ] Email threading view
- [ ] Label management
- [ ] Email filters
- [ ] Bulk operations
- [ ] Email templates
- [ ] Signature support
- [ ] HTML email composition
- [ ] Read receipts
- [ ] Email scheduling

---

## Version

**Version:** 1.0.0  
**Last Updated:** 2026-07-28  
**Author:** Peers AI Development Team
