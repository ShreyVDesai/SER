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
      // Don't automatically create inline UI to avoid Gmail DOM conflicts
      // User can trigger via extension popup instead
      this.isInitialized = true;
      console.log('AI Email Assistant initialized and ready');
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
    chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
      if (message.action === 'generateReply') {
        // When triggered from popup, show the side panel instead
        this.showSidePanel();
        sendResponse({ success: true });
      }
    });

    // Listen for Gmail navigation changes
    this.observeGmailChanges();
  }

  private observeGmailChanges() {
    // Disabled to avoid Gmail DOM conflicts
    // The extension works via popup trigger instead
    console.log('Gmail observer ready (UI creation disabled for stability)');
  }

  // @ts-ignore - Keeping for future use
  private createInlineUI() {
    const composeArea = this.findComposeArea();
    if (composeArea && !this.inlineButton) {
      this.inlineButton = createInlineUI(() => {
        this.showSidePanel();
      });
      composeArea.appendChild(this.inlineButton);
    }
  }

  // @ts-ignore - Keeping for future use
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
      onGenerate: (settings: EmailSettings, userInput: string) => this.handleGenerateReply(settings, userInput),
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

  private async handleGenerateReply(settings: EmailSettings, userInput: string) {
    try {
      console.log('[AI Assistant] ========================================');
      console.log('[AI Assistant] Starting AI reply generation');
      console.log('[AI Assistant] User input:', userInput);
      console.log('[AI Assistant] Settings:', JSON.stringify(settings, null, 2));
      
      // Extract actual email thread from Gmail for context
      console.log('[AI Assistant] Attempting to extract email thread from Gmail for context...');
      const emailThread = this.extractEmailThread();
      
      if (!emailThread) {
        console.warn('[AI Assistant] No email thread found - using user input only');
      } else {
        console.log('[AI Assistant] ✓ Email thread extracted for context');
        console.log('[AI Assistant] Subject:', emailThread.subject);
        console.log('[AI Assistant] Number of messages:', emailThread.messages.length);
      }
      
      console.log('[AI Assistant] Enhancing user message with AI...');
      const responses = await generateAIResponse(emailThread, settings, userInput);
      console.log('[AI Assistant] ✓ AI responses generated successfully');
      console.log('[AI Assistant] Number of variations:', responses.length);
      console.log('[AI Assistant] Response lengths:', responses.map(r => r.length));
      
      // Show response options in a modal
      console.log('[AI Assistant] Displaying response options modal...');
      this.showResponseOptionsModal(responses, settings, userInput);
      this.showSuccess(`${responses.length} variations generated successfully!`);
      console.log('[AI Assistant] ========================================');
      
    } catch (error) {
      console.error('[AI Assistant] ❌ Error generating reply:', error);
      console.error('[AI Assistant] Error stack:', error instanceof Error ? error.stack : 'No stack trace');
      this.showError('Failed to enhance message. Error: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  }

  private extractEmailThread(): EmailThread | null {
    try {
      console.log('[Extract] Starting email thread extraction...');
      const messages: EmailMessage[] = [];
      
      // Try multiple selectors for Gmail messages
      const selectors = [
        '[data-message-id]',
        '.gs .ii',  // Gmail message content
        '[role="listitem"]',
        '.adn.ads',  // Another Gmail message selector
      ];

      console.log('[Extract] Trying selectors:', selectors);
      
      let messageElements: NodeListOf<Element> | null = null;
      for (const selector of selectors) {
        const elements = document.querySelectorAll(selector);
        console.log(`[Extract] Selector "${selector}" found ${elements.length} elements`);
        if (elements.length > 0) {
          messageElements = elements;
          break;
        }
      }

      if (!messageElements || messageElements.length === 0) {
        console.warn('[Extract] No message elements found with any selector');
        return null;
      }

      console.log(`[Extract] Processing ${messageElements.length} message elements...`);
      
      messageElements.forEach((element, index) => {
        console.log(`[Extract] Processing message ${index + 1}/${messageElements!.length}...`);
        const message = this.extractEmailMessage(element as HTMLElement);
        if (message) {
          console.log(`[Extract] ✓ Message ${index + 1} extracted:`, {
            sender: message.sender,
            contentLength: message.content.length,
            hasTimestamp: !!message.timestamp
          });
          messages.push(message);
        } else {
          console.warn(`[Extract] ✗ Failed to extract message ${index + 1}`);
        }
      });

      if (messages.length === 0) {
        console.warn('[Extract] No messages could be extracted from elements');
        return null;
      }

      const subject = this.extractSubject();
      const participants = this.extractParticipants(messages);

      console.log('[Extract] ✓ Thread extraction complete:', {
        messagesCount: messages.length,
        subject,
        participantsCount: participants.length
      });

      return {
        messages,
        subject,
        participants,
      };
    } catch (error) {
      console.error('[Extract] ❌ Error extracting email thread:', error);
      console.error('[Extract] Error stack:', error instanceof Error ? error.stack : 'No stack trace');
      return null;
    }
  }

  private extractEmailMessage(element: HTMLElement): EmailMessage | null {
    try {
      // Try multiple selectors for sender
      const senderSelectors = ['[email]', '.go', '.gD', 'span[email]', '[data-hovercard-id]'];
      let senderElement: Element | null = null;
      for (const selector of senderSelectors) {
        senderElement = element.querySelector(selector);
        if (senderElement) break;
      }

      // Try multiple selectors for content
      const contentSelectors = ['.ii', '.a3s', '.email-body', '.message-content', '[data-message-text]'];
      let contentElement: Element | null = null;
      for (const selector of contentSelectors) {
        contentElement = element.querySelector(selector);
        if (contentElement) break;
      }

      // Try multiple selectors for timestamp
      const timestampSelectors = ['.g3', '.xW.xY', '.date', '.timestamp', 'span[title]'];
      let timestampElement: Element | null = null;
      for (const selector of timestampSelectors) {
        timestampElement = element.querySelector(selector);
        if (timestampElement) break;
      }

      if (!contentElement) {
        console.warn('[Extract Message] No content element found');
        return null;
      }

      const messageId = element.getAttribute('data-message-id') || 
                        element.getAttribute('data-legacy-message-id') || 
                        `msg-${Date.now()}`;
      
      const sender = senderElement?.getAttribute('email') || 
                     senderElement?.textContent?.trim() || 
                     'Unknown Sender';
      
      const content = contentElement.textContent?.trim() || '';
      const timestamp = timestampElement?.textContent?.trim() || 
                       timestampElement?.getAttribute('title') || 
                       '';

      console.log('[Extract Message] Extracted:', {
        id: messageId,
        sender,
        contentLength: content.length,
        timestamp
      });

      return {
        id: messageId,
        sender,
        content,
        timestamp,
        isFromUser: this.isFromCurrentUser(sender),
      };
    } catch (error) {
      console.error('[Extract Message] ❌ Error:', error);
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

  // @ts-ignore - Keeping for future use
  private insertResponseIntoCompose(response: string) {
    const composeBox = document.querySelector('[role="textbox"], .compose-textarea');
    if (composeBox) {
      (composeBox as HTMLElement).textContent = response;
      (composeBox as HTMLElement).dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  private showError(message: string) {
    this.showNotification(message, 'error');
  }

  private showSuccess(message: string) {
    this.showNotification(message, 'success');
  }

  private showNotification(message: string, type: 'success' | 'error') {
    // Create a temporary notification
    const notificationDiv = document.createElement('div');
    notificationDiv.className = `ai-email-notification ai-email-${type}`;
    notificationDiv.textContent = message;
    notificationDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      border-radius: 8px;
      z-index: 10000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      max-width: 400px;
      animation: slideIn 0.3s ease-out;
    `;
    
    // Set colors based on type
    if (type === 'error') {
      notificationDiv.style.background = '#fee';
      notificationDiv.style.color = '#c33';
      notificationDiv.style.border = '1px solid #fcc';
    } else {
      notificationDiv.style.background = '#d4edda';
      notificationDiv.style.color = '#155724';
      notificationDiv.style.border = '1px solid #c3e6cb';
    }
    
    document.body.appendChild(notificationDiv);
    
    setTimeout(() => {
      notificationDiv.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => {
        notificationDiv.remove();
      }, 300);
    }, 5000);
  }

  private showResponseOptionsModal(responses: string[], settings: EmailSettings, userInput?: string) {
    console.log('[Modal] Creating response options modal with', responses.length, 'variations...');
    
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 10001;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.2s ease-out;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.style.cssText = `
      background: white;
      border-radius: 12px;
      padding: 24px;
      max-width: 700px;
      max-height: 85vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    `;

    const header = document.createElement('div');
    header.style.marginBottom = '20px';
    
    const title = document.createElement('h2');
    title.textContent = '✨ AI-Enhanced Variations';
    title.style.cssText = 'margin: 0 0 8px 0; font-size: 20px; font-weight: 600; color: #111;';
    
    const subtitle = document.createElement('p');
    subtitle.textContent = `Tone: ${settings.tone} • Style: ${settings.style} • Length: ${settings.length}`;
    subtitle.style.cssText = 'margin: 0; font-size: 14px; color: #666;';
    
    header.appendChild(title);
    header.appendChild(subtitle);

    // Show original input if provided
    if (userInput) {
      const originalBox = document.createElement('div');
      originalBox.style.cssText = 'background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px; margin-top: 12px; border-radius: 6px;';
      
      const originalLabel = document.createElement('div');
      originalLabel.textContent = '📝 Your original message:';
      originalLabel.style.cssText = 'font-size: 12px; font-weight: 600; color: #92400e; margin-bottom: 6px;';
      
      const originalText = document.createElement('div');
      originalText.textContent = userInput;
      originalText.style.cssText = 'font-size: 13px; color: #78350f; font-style: italic;';
      
      originalBox.appendChild(originalLabel);
      originalBox.appendChild(originalText);
      header.appendChild(originalBox);
    }
    
    // Container for all options
    const optionsContainer = document.createElement('div');
    optionsContainer.style.marginTop = '20px';

    // Create each option
    responses.forEach((response, index) => {
      const optionBox = document.createElement('div');
      optionBox.style.cssText = `
        background: #f8f9fa;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 16px;
        cursor: pointer;
        transition: all 0.2s;
      `;

      const optionHeader = document.createElement('div');
      optionHeader.style.cssText = 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;';

      const optionLabel = document.createElement('div');
      optionLabel.textContent = `Option ${index + 1}`;
      optionLabel.style.cssText = 'font-weight: 600; color: #374151; font-size: 14px;';

      const styleLabel = document.createElement('span');
      const styleNames = ['Standard', 'Concise', 'Detailed'];
      styleLabel.textContent = styleNames[index] || `Variation ${index + 1}`;
      styleLabel.style.cssText = 'font-size: 12px; color: #6b7280; background: #e5e7eb; padding: 4px 8px; border-radius: 4px;';

      optionHeader.appendChild(optionLabel);
      optionHeader.appendChild(styleLabel);

      const optionContent = document.createElement('div');
      optionContent.textContent = response;
      optionContent.style.cssText = 'white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #333;';

      const copyButton = document.createElement('button');
      copyButton.textContent = '📋 Copy this variation';
      copyButton.style.cssText = `
        margin-top: 12px;
        padding: 8px 16px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.2s;
        width: 100%;
      `;

      copyButton.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log('[Modal] Copy button clicked for option', index + 1);
        navigator.clipboard.writeText(response).then(() => {
          console.log('[Modal] ✓ Response copied to clipboard');
          copyButton.textContent = '✓ Copied!';
          copyButton.style.background = '#10b981';
          setTimeout(() => {
            copyButton.textContent = '📋 Copy this variation';
            copyButton.style.background = '#3b82f6';
          }, 2000);
          this.showSuccess('Response copied to clipboard!');
        }).catch((err) => {
          console.error('[Modal] ❌ Failed to copy:', err);
          this.showError('Failed to copy to clipboard');
        });
      });

      copyButton.addEventListener('mouseenter', () => {
        copyButton.style.background = '#2563eb';
      });

      copyButton.addEventListener('mouseleave', () => {
        if (!copyButton.textContent.includes('Copied')) {
          copyButton.style.background = '#3b82f6';
        }
      });

      optionBox.addEventListener('mouseenter', () => {
        optionBox.style.borderColor = '#3b82f6';
        optionBox.style.background = '#eff6ff';
      });

      optionBox.addEventListener('mouseleave', () => {
        optionBox.style.borderColor = '#e5e7eb';
        optionBox.style.background = '#f8f9fa';
      });

      optionBox.appendChild(optionHeader);
      optionBox.appendChild(optionContent);
      optionBox.appendChild(copyButton);
      optionsContainer.appendChild(optionBox);
    });

    // Close button
    const closeButtonContainer = document.createElement('div');
    closeButtonContainer.style.cssText = 'border-top: 1px solid #e5e7eb; padding-top: 16px; margin-top: 20px;';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.style.cssText = `
      width: 100%;
      padding: 12px;
      background: #6b7280;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    `;

    closeBtn.addEventListener('click', () => {
      console.log('[Modal] Close button clicked');
      if (overlay && overlay.parentNode) {
        overlay.remove();
        console.log('[Modal] ✓ Modal closed');
      }
    });

    closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.background = '#4b5563';
    });

    closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.background = '#6b7280';
    });

    closeButtonContainer.appendChild(closeBtn);

    modal.appendChild(header);
    modal.appendChild(optionsContainer);
    modal.appendChild(closeButtonContainer);

    overlay.appendChild(modal);

    // Check if document.body exists before appending
    if (document.body) {
      document.body.appendChild(overlay);
      console.log('[Modal] ✓ Modal displayed successfully with', responses.length, 'options');
    } else {
      console.error('[Modal] ❌ Cannot show modal: document.body is null');
      return;
    }

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay && overlay.parentNode) {
        console.log('[Modal] Overlay clicked, closing modal');
        overlay.remove();
      }
    });
  }

  // @ts-ignore - Keeping for backward compatibility
  private showResponseModal(response: string, settings: EmailSettings, userInput?: string) {
    console.log('[Modal] Creating response modal...');
    
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 10001;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.2s ease-out;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.style.cssText = `
      background: white;
      border-radius: 12px;
      padding: 24px;
      max-width: 600px;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    `;

    const header = document.createElement('div');
    header.style.marginBottom = '20px';
    
    const title = document.createElement('h2');
    title.textContent = userInput ? '✨ Enhanced Message' : '🤖 AI-Generated Reply';
    title.style.cssText = 'margin: 0 0 8px 0; font-size: 20px; font-weight: 600; color: #111;';
    
    const subtitle = document.createElement('p');
    subtitle.textContent = `Tone: ${settings.tone} • Style: ${settings.style} • Length: ${settings.length}`;
    subtitle.style.cssText = 'margin: 0; font-size: 14px; color: #666;';
    
    header.appendChild(title);
    header.appendChild(subtitle);

    // Show original input if provided
    if (userInput) {
      const originalBox = document.createElement('div');
      originalBox.style.cssText = 'background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px; margin-top: 12px; border-radius: 6px;';
      
      const originalLabel = document.createElement('div');
      originalLabel.textContent = '📝 Your original message:';
      originalLabel.style.cssText = 'font-size: 12px; font-weight: 600; color: #92400e; margin-bottom: 6px;';
      
      const originalText = document.createElement('div');
      originalText.textContent = userInput;
      originalText.style.cssText = 'font-size: 13px; color: #78350f; font-style: italic;';
      
      originalBox.appendChild(originalLabel);
      originalBox.appendChild(originalText);
      header.appendChild(originalBox);
    }
    
    const responseBox = document.createElement('div');
    responseBox.textContent = response;
    responseBox.style.cssText = 'background: #f8f9fa; border-radius: 8px; padding: 16px; margin-bottom: 20px; white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #333;';
    
    const buttonContainer = document.createElement('div');
    buttonContainer.style.cssText = 'display: flex; gap: 12px; justify-content: flex-end;';
    
    const copyBtn = document.createElement('button');
    copyBtn.id = 'copy-response-btn';
    copyBtn.textContent = '📋 Copy to Clipboard';
    copyBtn.style.cssText = `
      padding: 10px 20px;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.id = 'close-modal-btn';
    closeBtn.textContent = 'Close';
    closeBtn.style.cssText = `
      padding: 10px 20px;
      background: #6b7280;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
    `;
    
    buttonContainer.appendChild(copyBtn);
    buttonContainer.appendChild(closeBtn);
    
    modal.appendChild(header);
    modal.appendChild(responseBox);
    modal.appendChild(buttonContainer);
    
    overlay.appendChild(modal);
    
    // SAFE: Check if document.body exists before appending
    if (document.body) {
      document.body.appendChild(overlay);
      console.log('[Modal] ✓ Modal displayed successfully');
    } else {
      console.error('[Modal] ❌ Cannot show modal: document.body is null');
      return;
    }

    // Add event listeners with null checks
    copyBtn.addEventListener('click', () => {
      console.log('[Modal] Copy button clicked');
      navigator.clipboard.writeText(response).then(() => {
        console.log('[Modal] ✓ Response copied to clipboard');
        this.showSuccess('Response copied to clipboard!');
      }).catch((err) => {
        console.error('[Modal] ❌ Failed to copy:', err);
        this.showError('Failed to copy to clipboard');
      });
    });

    closeBtn.addEventListener('click', () => {
      console.log('[Modal] Close button clicked');
      if (overlay && overlay.parentNode) {
        overlay.remove();
        console.log('[Modal] ✓ Modal closed');
      }
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay && overlay.parentNode) {
        console.log('[Modal] Overlay clicked, closing modal');
        overlay.remove();
      }
    });
  }
}

// Initialize the content script
new GmailContentScript();
