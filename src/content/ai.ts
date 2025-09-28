import { EmailThread, EmailMessage } from '../types/email';
import { EmailSettings } from '../popup/App';

export async function generateAIResponse(
  emailThread: EmailThread,
  settings: EmailSettings
): Promise<string> {
  try {
    // First, try to use Chrome AI APIs if available
    if (await isChromeAIAvailable()) {
      return await generateWithChromeAI(emailThread, settings);
    }
    
    // Fallback to Gemini Nano (simulated for demo)
    return await generateWithGeminiNano(emailThread, settings);
  } catch (error) {
    console.error('Error generating AI response:', error);
    throw new Error('Failed to generate AI response');
  }
}

async function isChromeAIAvailable(): Promise<boolean> {
  try {
    // Check if Chrome AI APIs are available
    return typeof (window as any).chrome?.ai !== 'undefined';
  } catch {
    return false;
  }
}

async function generateWithChromeAI(
  emailThread: EmailThread,
  settings: EmailSettings
): Promise<string> {
  const prompt = buildPrompt(emailThread, settings);
  
  try {
    // Use Chrome Prompt API
    const response = await (window as any).chrome.ai.prompt({
      prompt: prompt,
      maxTokens: getMaxTokens(settings.length),
      temperature: getTemperature(settings.tone),
    });

    let generatedText = response.text || '';

    // Apply proofreader if enabled
    if (settings.enableProofreader) {
      generatedText = await applyProofreader(generatedText);
    }

    // Apply rewriter if enabled
    if (settings.enableRewriter) {
      generatedText = await applyRewriter(generatedText, settings);
    }

    return generatedText;
  } catch (error) {
    console.error('Chrome AI API error:', error);
    throw error;
  }
}

async function generateWithGeminiNano(
  emailThread: EmailThread,
  settings: EmailSettings
): Promise<string> {
  // Simulated Gemini Nano response for demo purposes
  // In a real implementation, this would interface with Gemini Nano
  const prompt = buildPrompt(emailThread, settings);
  
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate a contextual response based on the email thread
  const response = generateContextualResponse(emailThread, settings);
  
  let generatedText = response;

  // Apply proofreader if enabled
  if (settings.enableProofreader) {
    generatedText = await applyProofreader(generatedText);
  }

  // Apply rewriter if enabled
  if (settings.enableRewriter) {
    generatedText = await applyRewriter(generatedText, settings);
  }

  return generatedText;
}

function buildPrompt(emailThread: EmailThread, settings: EmailSettings): string {
  const context = emailThread.messages
    .map(msg => `${msg.sender}: ${msg.content}`)
    .join('\n\n');

  return `You are an AI email assistant. Generate a professional email reply based on the following email thread:

Subject: ${emailThread.subject}

Email Thread:
${context}

Requirements:
- Tone: ${settings.tone}
- Style: ${settings.style}
- Length: ${settings.length}
- Be contextually appropriate
- Maintain professional communication
- Address all relevant points from the thread

Generate a reply that the user can send directly.`;
}

function generateContextualResponse(emailThread: EmailThread, settings: EmailSettings): string {
  const lastMessage = emailThread.messages[emailThread.messages.length - 1];
  const isReply = emailThread.messages.length > 1;
  
  let response = '';
  
  // Generate greeting based on tone
  switch (settings.tone) {
    case 'formal':
      response += 'Dear Team,\n\n';
      break;
    case 'casual':
      response += 'Hi there,\n\n';
      break;
    case 'persuasive':
      response += 'Hello,\n\n';
      break;
    case 'friendly':
    default:
      response += 'Hi,\n\n';
      break;
  }

  // Generate contextual content
  if (isReply) {
    response += `Thank you for your message regarding "${emailThread.subject}". `;
    
    if (settings.tone === 'formal') {
      response += 'I appreciate you reaching out and would like to provide the following response:\n\n';
    } else if (settings.tone === 'casual') {
      response += 'Thanks for getting in touch! Here\'s what I think:\n\n';
    } else {
      response += 'I\'d like to respond as follows:\n\n';
    }
  } else {
    response += `I hope this email finds you well. `;
    
    if (settings.tone === 'formal') {
      response += 'I am writing to you regarding the following matter:\n\n';
    } else {
      response += 'I wanted to reach out about the following:\n\n';
    }
  }

  // Add contextual content based on the last message
  const content = lastMessage.content.toLowerCase();
  
  if (content.includes('meeting') || content.includes('schedule')) {
    response += 'I\'d be happy to discuss scheduling options. ';
    if (settings.tone === 'formal') {
      response += 'Please let me know your availability and I will coordinate accordingly.';
    } else {
      response += 'Let me know what works best for you!';
    }
  } else if (content.includes('question') || content.includes('?')) {
    response += 'To answer your question: ';
    if (settings.tone === 'formal') {
      response += 'I will need to review the details and provide you with a comprehensive response shortly.';
    } else {
      response += 'I\'ll look into this and get back to you soon.';
    }
  } else if (content.includes('urgent') || content.includes('asap')) {
    response += 'I understand this is time-sensitive. ';
    if (settings.tone === 'formal') {
      response += 'I will prioritize this matter and respond promptly.';
    } else {
      response += 'I\'ll handle this right away!';
    }
  } else {
    response += 'I appreciate your message and will review the details. ';
    if (settings.tone === 'formal') {
      response += 'I will follow up with you shortly.';
    } else {
      response += 'I\'ll get back to you soon.';
    }
  }

  // Add closing based on tone
  response += '\n\n';
  
  switch (settings.tone) {
    case 'formal':
      response += 'Best regards,\n[Your Name]';
      break;
    case 'casual':
      response += 'Thanks!\n[Your Name]';
      break;
    case 'persuasive':
      response += 'Looking forward to your response.\n\nBest,\n[Your Name]';
      break;
    case 'friendly':
    default:
      response += 'Best,\n[Your Name]';
      break;
  }

  return response;
}

async function applyProofreader(text: string): Promise<string> {
  try {
    if (await isChromeAIAvailable()) {
      const result = await (window as any).chrome.ai.proofreader({
        text: text,
      });
      return result.text || text;
    }
  } catch (error) {
    console.error('Proofreader error:', error);
  }
  
  // Fallback: basic proofreading simulation
  return text
    .replace(/\bi\b/g, 'I')
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bdon't\b/g, 'do not');
}

async function applyRewriter(text: string, settings: EmailSettings): Promise<string> {
  try {
    if (await isChromeAIAvailable()) {
      const result = await (window as any).chrome.ai.rewriter({
        text: text,
        tone: settings.tone,
        style: settings.style,
      });
      return result.text || text;
    }
  } catch (error) {
    console.error('Rewriter error:', error);
  }
  
  // Fallback: return original text
  return text;
}

function getMaxTokens(length: EmailSettings['length']): number {
  switch (length) {
    case 'short': return 100;
    case 'medium': return 300;
    case 'long': return 500;
    default: return 300;
  }
}

function getTemperature(tone: EmailSettings['tone']): number {
  switch (tone) {
    case 'formal': return 0.3;
    case 'casual': return 0.7;
    case 'persuasive': return 0.5;
    case 'friendly': return 0.6;
    default: return 0.5;
  }
}
