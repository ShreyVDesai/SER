export interface EmailMessage {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isFromUser: boolean;
}

export interface EmailThread {
  messages: EmailMessage[];
  subject: string;
  participants: string[];
}
