import { EmailThread, EmailMessage } from '../types/email';
import { EmailSettings } from '../popup/App';
import { createInlineUI, createSidePanel } from './ui';
import { generateAIResponse } from './ai';

class GmailContentScript {
  private isInitialized = false;
  private sidePanel: HTMLElement | null = null;
  private inlineButton: HTMLElement | null = null;

  constructor() {
    this.init();
  }

  private init() {
    if (this.isInitialized) return;
    
    // Wait for Gmail to load
    this.waitForGmail(() => {
      this.setupEventListeners();
      this.createInlineUI();
      this.isInitialized = true;
    });
  }

  private waitForGmail(callback: () => void) {
    const checkGmail = () => {
      if (document.querySelector('[role="main"]')) {
        callback();
      } else {
        setTimeout(checkGmail, 1000);
      }
    };
    checkGmail();
  }

  private setupEventListeners() {
    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'generateReply') {
        this.handleGenerateReply(message.settings);
        sendResponse({ success: true });
      }
    });

    // Listen for Gmail navigation changes
    this.observeGmailChanges();
  }

  private observeGmailChanges() {
    const observer = new MutationObserver(() => {
      if (!this.inlineButton) {
        this.createInlineUI();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  private createInlineUI() {
    const composeArea = this.findComposeArea();
    if (composeArea && !this.inlineButton) {
      this.inlineButton = createInlineUI(() => {
        this.showSidePanel();
      });
      composeArea.appendChild(this.inlineButton);
    }
  }

  private findComposeArea(): HTMLElement | null {
    // Look for Gmail's compose area
    const selectors = [
      '[role="main"] [data-thread-perm-id]',
      '.thread',
      '[data-thread-id]',
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element as HTMLElement;
      }
    }

    return null;
  }

  private showSidePanel() {
    if (this.sidePanel) {
      this.sidePanel.remove();
    }

    this.sidePanel = createSidePanel({
      onGenerate: (settings: EmailSettings) => this.handleGenerateReply(settings),
      onClose: () => this.hideSidePanel(),
    });

    document.body.appendChild(this.sidePanel);
  }

  private hideSidePanel() {
    if (this.sidePanel) {
      this.sidePanel.remove();
      this.sidePanel = null;
    }
  }

  private async handleGenerateReply(settings: EmailSettings) {
    try {
      const emailThread = this.extractEmailThread();
      if (!emailThread) {
        throw new Error('No email thread found');
      }

      const response = await generateAIResponse(emailThread, settings);
      this.insertResponseIntoCompose(response);
    } catch (error) {
      console.error('Error generating reply:', error);
      this.showError('Failed to generate reply. Please try again.');
    }
  }

  private extractEmailThread(): EmailThread | null {
    try {
      const messages: EmailMessage[] = [];
      
      // Extract email messages from Gmail thread
      const messageElements = document.querySelectorAll('[data-message-id]');
      
      messageElements.forEach((element) => {
        const message = this.extractEmailMessage(element as HTMLElement);
        if (message) {
          messages.push(message);
        }
      });

      if (messages.length === 0) {
        return null;
      }

      return {
        messages,
        subject: this.extractSubject(),
        participants: this.extractParticipants(messages),
      };
    } catch (error) {
      console.error('Error extracting email thread:', error);
      return null;
    }
  }

  private extractEmailMessage(element: HTMLElement): EmailMessage | null {
    try {
      const senderElement = element.querySelector('[email]');
      const contentElement = element.querySelector('.email-body, .message-content');
      const timestampElement = element.querySelector('.date, .timestamp');

      if (!senderElement || !contentElement) {
        return null;
      }

      return {
        id: element.getAttribute('data-message-id') || '',
        sender: senderElement.getAttribute('email') || senderElement.textContent || '',
        content: contentElement.textContent || '',
        timestamp: timestampElement?.textContent || '',
        isFromUser: this.isFromCurrentUser(senderElement.getAttribute('email') || ''),
      };
    } catch (error) {
      console.error('Error extracting email message:', error);
      return null;
    }
  }

  private extractSubject(): string {
    const subjectElement = document.querySelector('h2, .subject, [data-thread-perm-id] h2');
    return subjectElement?.textContent?.trim() || 'No Subject';
  }

  private extractParticipants(messages: EmailMessage[]): string[] {
    const participants = new Set<string>();
    messages.forEach((message) => {
      participants.add(message.sender);
    });
    return Array.from(participants);
  }

  private isFromCurrentUser(email: string): boolean {
    // This is a simplified check - in a real implementation,
    // you'd need to get the current user's email from Gmail
    return email.includes('@gmail.com') || email.includes('@googlemail.com');
  }

  private insertResponseIntoCompose(response: string) {
    const composeBox = document.querySelector('[role="textbox"], .compose-textarea');
    if (composeBox) {
      (composeBox as HTMLElement).textContent = response;
      (composeBox as HTMLElement).dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  private showError(message: string) {
    // Create a temporary error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'ai-email-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #fee;
      color: #c33;
      padding: 12px;
      border-radius: 4px;
      z-index: 10000;
      font-family: Arial, sans-serif;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
      errorDiv.remove();
    }, 5000);
  }
}

// Initialize the content script
new GmailContentScript();
