// Chrome messaging utilities

export interface ChromeMessage {
  action: string;
  data?: any;
}

export interface ChromeResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export class MessageHandler {
  static async sendMessage(message: ChromeMessage): Promise<ChromeResponse> {
    try {
      const response = await chrome.runtime.sendMessage(message);
      return response || { success: false, error: 'No response received' };
    } catch (error) {
      console.error('Message sending failed:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  static async sendMessageToTab(tabId: number, message: ChromeMessage): Promise<ChromeResponse> {
    try {
      const response = await chrome.tabs.sendMessage(tabId, message);
      return response || { success: false, error: 'No response received' };
    } catch (error) {
      console.error('Tab message sending failed:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  static setupMessageListener(handler: (message: ChromeMessage, sender: chrome.runtime.MessageSender) => Promise<ChromeResponse> | ChromeResponse) {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      const result = handler(message, sender);
      
      if (result instanceof Promise) {
        result.then(sendResponse).catch((error) => {
          sendResponse({ success: false, error: error.message });
        });
        return true; // Keep message channel open for async response
      } else {
        sendResponse(result);
      }
    });
  }
}

// Common message actions
export const MESSAGE_ACTIONS = {
  GET_SETTINGS: 'getSettings',
  SAVE_SETTINGS: 'saveSettings',
  GENERATE_REPLY: 'generateReply',
  CHECK_GMAIL_ACTIVE: 'checkGmailActive',
  GET_EXTENSION_STATE: 'getExtensionState',
  INCREMENT_USAGE: 'incrementUsage',
} as const;
