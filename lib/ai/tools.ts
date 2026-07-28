import { sendEmailTool } from "./tools/email";
import { listCalendarEventsTool } from "./tools/list-calendar-events";
import {
  getInboxSummaryTool,
  searchEmailsTool,
  readEmailTool,
  listEmailsTool,
  sendEmailTool as gmailSendEmailTool,
  replyToEmailTool,
  draftEmailTool,
  markEmailAsReadTool,
} from "./tools/gmail-tools";

export const tools = {
  // Legacy email tool (keeping for backward compatibility)
  sendEmail: sendEmailTool,

  // Calendar tools
  listCalendarEvents: listCalendarEventsTool,

  // Gmail tools
  getInboxSummary: getInboxSummaryTool,
  searchEmails: searchEmailsTool,
  readEmail: readEmailTool,
  listEmails: listEmailsTool,
  sendGmail: gmailSendEmailTool,
  replyToEmail: replyToEmailTool,
  draftEmail: draftEmailTool,
  markEmailAsRead: markEmailAsReadTool,
};