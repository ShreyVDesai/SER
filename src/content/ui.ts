import { EmailSettings } from '../popup/App';

export function createInlineUI(onClick: () => void): HTMLElement {
  const button = document.createElement('button');
  button.className = 'ai-email-inline-button';
  button.innerHTML = `
    <div style="
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s;
    ">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
      Generate AI Reply
    </div>
  `;
  
  button.addEventListener('click', onClick);
  button.addEventListener('mouseenter', () => {
    button.style.backgroundColor = '#2563eb';
  });
  button.addEventListener('mouseleave', () => {
    button.style.backgroundColor = '#3b82f6';
  });

  return button;
}

export function createSidePanel(config: {
  onGenerate: (settings: EmailSettings, userInput: string) => void;
  onClose: () => void;
}): HTMLElement {
  const panel = document.createElement('div');
  panel.className = 'ai-email-side-panel';
  panel.style.cssText = `
    position: fixed;
    top: 0;
    right: 0;
    width: 420px;
    height: 100vh;
    background: white;
    border-left: 1px solid #e5e7eb;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    box-shadow: -4px 0 12px rgba(0, 0, 0, 0.1);
  `;

  const contentHtml = `
    <div style="padding: 20px; height: 100%; display: flex; flex-direction: column;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0; font-size: 18px; font-weight: 600; color: #111827;">AI Email Assistant</h2>
        <button id="close-panel" style="
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          color: #6b7280;
          padding: 4px;
        ">×</button>
      </div>
      
      <div style="flex: 1; overflow-y: auto;">
        <div style="margin-bottom: 20px;">
          <label style="display: block; font-size: 14px; font-weight: 600; color: #111827; margin-bottom: 8px;">
            Your Message
          </label>
          <textarea id="user-input" placeholder="Type your brief message here... (e.g., 'Thanks, I'll review and get back to you tomorrow')" style="
            width: 100%;
            min-height: 120px;
            padding: 12px;
            border: 2px solid #d1d5db;
            border-radius: 8px;
            font-size: 14px;
            font-family: inherit;
            resize: vertical;
            line-height: 1.5;
          "></textarea>
          <div style="font-size: 12px; color: #6b7280; margin-top: 6px;">
            💡 Write a brief message and let AI enhance it with the selected tone and style
          </div>
        </div>

        <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; margin-bottom: 20px;">
          <div style="font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 12px;">
            ⚙️ Enhancement Settings
          </div>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
            Tone
          </label>
          <select id="tone-select" style="
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            font-size: 14px;
            background: white;
            cursor: pointer;
          ">
            <option value="friendly">Friendly</option>
            <option value="formal">Formal</option>
            <option value="casual">Casual</option>
            <option value="persuasive">Persuasive</option>
          </select>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
            Style
          </label>
          <select id="style-select" style="
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            font-size: 14px;
            background: white;
            cursor: pointer;
          ">
            <option value="conversational">Conversational</option>
            <option value="concise">Concise</option>
            <option value="detailed">Detailed</option>
          </select>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
            Length
          </label>
          <select id="length-select" style="
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            font-size: 14px;
            background: white;
            cursor: pointer;
          ">
            <option value="medium">Medium</option>
            <option value="short">Short</option>
            <option value="long">Long</option>
          </select>
        </div>
        
        <div style="margin-bottom: 12px;">
          <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #374151; cursor: pointer;">
            <input type="checkbox" id="proofreader-check" checked style="margin: 0; cursor: pointer;">
            Enable Proofreader
          </label>
        </div>
        
        <div style="margin-bottom: 20px;">
          <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #374151; cursor: pointer;">
            <input type="checkbox" id="rewriter-check" checked style="margin: 0; cursor: pointer;">
            Enable Rewriter
          </label>
        </div>
      </div>
      
      <div style="border-top: 1px solid #e5e7eb; padding-top: 16px;">
        <button id="generate-button" style="
          width: 100%;
          padding: 12px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        ">✨ Enhance with AI</button>
      </div>
    </div>
  `;

  // Create elements safely without innerHTML
  const container = document.createElement('div');
  panel.appendChild(container);
  container.outerHTML = contentHtml;

  // Add event listeners
  const closeButton = panel.querySelector('#close-panel');
  const generateButton = panel.querySelector('#generate-button');
  const userInput = panel.querySelector('#user-input') as HTMLTextAreaElement;

  closeButton?.addEventListener('click', config.onClose);
  
  generateButton?.addEventListener('click', () => {
    const message = userInput?.value?.trim() || '';
    
    if (!message) {
      alert('Please enter your message first!');
      userInput?.focus();
      return;
    }

    const tone = (panel.querySelector('#tone-select') as HTMLSelectElement)?.value || 'friendly';
    const style = (panel.querySelector('#style-select') as HTMLSelectElement)?.value || 'conversational';
    const length = (panel.querySelector('#length-select') as HTMLSelectElement)?.value || 'medium';
    const enableProofreader = (panel.querySelector('#proofreader-check') as HTMLInputElement)?.checked || false;
    const enableRewriter = (panel.querySelector('#rewriter-check') as HTMLInputElement)?.checked || false;

    const settings: EmailSettings = {
      tone: tone as EmailSettings['tone'],
      style: style as EmailSettings['style'],
      length: length as EmailSettings['length'],
      enableProofreader,
      enableRewriter,
    };

    config.onGenerate(settings, message);
  });

  generateButton?.addEventListener('mouseenter', () => {
    (generateButton as HTMLElement).style.backgroundColor = '#2563eb';
  });
  
  generateButton?.addEventListener('mouseleave', () => {
    (generateButton as HTMLElement).style.backgroundColor = '#3b82f6';
  });

  // Auto-focus the textarea
  setTimeout(() => userInput?.focus(), 100);

  return panel;
}
