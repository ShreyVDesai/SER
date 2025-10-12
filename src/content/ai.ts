import { EmailThread } from '../types/email';
import { EmailSettings } from '../popup/App';

export async function generateAIResponse(
  emailThread: EmailThread | null,
  settings: EmailSettings,
  userInput?: string
): Promise<string[]> {
  try {
    console.log('[AI] User input provided:', !!userInput);
    console.log('[AI] Email thread provided:', !!emailThread);
    
    // Try to use Chrome AI APIs first
    if (await isChromeAIAvailable()) {
      console.log('[AI] Chrome AI APIs available, using real AI...');
      return await generateWithChromeAI(emailThread, settings, userInput);
    } else {
      console.log('[AI] Chrome AI APIs not available, using fallback...');
      return await generateWithGeminiNano(emailThread, settings, userInput);
    }
  } catch (error) {
    console.error('[AI] Error generating AI response:', error);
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
  emailThread: EmailThread | null,
  settings: EmailSettings,
  userInput?: string
): Promise<string[]> {
  console.log('[AI Chrome] Using Chrome AI API with user input:', !!userInput);
  
  if (!userInput) {
    throw new Error('User input is required for message enhancement');
  }
  
  const prompt = buildEnhancementPrompt(emailThread, settings, userInput);
  console.log('[AI Chrome] Built prompt for API:', prompt.substring(0, 200) + '...');
  
  try {
    // Check if Prompt API is available
    const capabilities = await (window as any).ai?.languageModel?.capabilities();
    console.log('[AI Chrome] AI capabilities:', capabilities);
    
    if (capabilities?.available !== 'readily') {
      console.warn('[AI Chrome] AI not readily available, status:', capabilities?.available);
      // Fall back to simulated responses
      return await generateWithGeminiNano(emailThread, settings, userInput);
    }

    // Create AI session
    console.log('[AI Chrome] Creating AI session...');
    const session = await (window as any).ai.languageModel.create({
      systemPrompt: 'You are a professional email writing assistant. Generate polished, contextual email responses.',
      temperature: getTemperature(settings.tone),
      topK: 3,
    });

    console.log('[AI Chrome] AI session created, sending prompt...');
    
    // Generate response from AI
    const aiResponse = await session.prompt(prompt);
    console.log('[AI Chrome] ✓ AI response received, length:', aiResponse.length);
    console.log('[AI Chrome] Response preview:', aiResponse.substring(0, 200) + '...');

    // Parse multiple options from the AI response
    const responses = parseMultipleResponses(aiResponse);
    console.log('[AI Chrome] Parsed', responses.length, 'variations from AI response');

    // Apply proofreader and rewriter if enabled
    const enhancedResponses: string[] = [];
    for (let i = 0; i < responses.length; i++) {
      let enhanced = responses[i];
      
      if (settings.enableProofreader) {
        console.log(`[AI Chrome] Applying proofreader to option ${i + 1}...`);
        enhanced = await applyProofreader(enhanced);
      }

      if (settings.enableRewriter) {
        console.log(`[AI Chrome] Applying rewriter to option ${i + 1}...`);
        enhanced = await applyRewriter(enhanced, settings);
      }

      enhancedResponses.push(enhanced);
    }

    // Destroy session to free resources
    session.destroy();
    console.log('[AI Chrome] AI session destroyed');

    return enhancedResponses;
  } catch (error) {
    console.error('[AI Chrome] Chrome AI API error:', error);
    console.warn('[AI Chrome] Falling back to simulated responses');
    // Fallback to simulated if real AI fails
    return await generateWithGeminiNano(emailThread, settings, userInput);
  }
}

async function generateWithGeminiNano(
  emailThread: EmailThread | null,
  settings: EmailSettings,
  userInput?: string
): Promise<string[]> {
  console.log('[AI Gemini] Processing request...');
  console.log('[AI Gemini] User input:', userInput);
  console.log('[AI Gemini] Has email context:', !!emailThread);
  
  // Build the AI prompt
  const prompt = buildEnhancementPrompt(emailThread, settings, userInput);
  console.log('[AI Gemini] Prompt built, length:', prompt.length);
  
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Generate multiple response variations
  // In production, this would call the actual Gemini Nano API
  const responses = await generateMultipleResponses(prompt, emailThread, settings, userInput);
  
  console.log('[AI Gemini] ✓ Generated', responses.length, 'response variations');
  return responses;
}

function buildEnhancementPrompt(
  emailThread: EmailThread | null,
  settings: EmailSettings,
  userInput?: string
): string {
  let prompt = `You are an AI email writing assistant. Your task is to enhance and polish the user's brief message into a professional email.

STYLE GUIDELINES:
- Tone: ${settings.tone} (${getToneDescription(settings.tone)})
- Style: ${settings.style} (${getStyleDescription(settings.style)})
- Length: ${settings.length} (${getLengthDescription(settings.length)})
`;

  if (emailThread) {
    const context = emailThread.messages
      .map(msg => `From ${msg.sender}:\n${msg.content}`)
      .join('\n\n---\n\n');

    prompt += `\nEMAIL CONTEXT:
Subject: ${emailThread.subject}

Previous messages in this thread:
${context}

`;
  }

  if (userInput) {
    prompt += `USER'S MESSAGE:
"${userInput}"

`;
  }

  prompt += `TASK:
Generate 2-3 variations of the email response based on the user's message and the provided style guidelines. Each variation should:
1. Maintain the user's core message and intent
2. Add appropriate greeting and closing for the ${settings.tone} tone
3. Be ${settings.style} in style
4. Be ${settings.length} in length
5. Include context from the email thread if relevant

Format your response as follows:
OPTION 1:
[First variation]

OPTION 2:
[Second variation]

OPTION 3:
[Third variation]`;

  return prompt;
}

function getToneDescription(tone: string): string {
  const descriptions: Record<string, string> = {
    formal: 'Professional, respectful, and businesslike',
    casual: 'Relaxed, informal, and friendly',
    friendly: 'Warm, approachable, and personable',
    persuasive: 'Convincing, compelling, and motivating'
  };
  return descriptions[tone] || 'Professional';
}

function getStyleDescription(style: string): string {
  const descriptions: Record<string, string> = {
    concise: 'Brief and to the point',
    detailed: 'Comprehensive and thorough',
    conversational: 'Natural and flowing'
  };
  return descriptions[style] || 'Clear';
}

function getLengthDescription(length: string): string {
  const descriptions: Record<string, string> = {
    short: '1-2 sentences',
    medium: '2-3 short paragraphs',
    long: '3-4 detailed paragraphs'
  };
  return descriptions[length] || 'Moderate';
}

async function generateMultipleResponses(
  prompt: string,
  emailThread: EmailThread | null,
  settings: EmailSettings,
  userInput?: string
): Promise<string[]> {
  console.log('[AI Multi] Generating multiple response variations...');
  console.log('[AI Multi] Prompt length:', prompt.length);
  
  // In production, this would call the actual AI API with the prompt
  // For now, we'll generate variations programmatically based on the settings
  
  if (!userInput) {
    userInput = 'Thank you for your message. I will review and respond accordingly.';
  }

  const responses: string[] = [];
  
  // Generate Option 1: Standard enhancement
  responses.push(enhanceUserMessage(userInput, emailThread, settings));
  
  // Generate Option 2: More concise variation
  const conciseSettings = { ...settings, style: 'concise' as const };
  responses.push(enhanceUserMessage(userInput, emailThread, conciseSettings));
  
  // Generate Option 3: More detailed variation
  const detailedSettings = { ...settings, style: 'detailed' as const };
  responses.push(enhanceUserMessage(userInput, emailThread, detailedSettings));
  
  console.log('[AI Multi] ✓ Generated', responses.length, 'variations');
  return responses;
}

function enhanceUserMessage(userInput: string, emailThread: EmailThread | null, settings: EmailSettings): string {
  console.log('[AI Enhance] Enhancing user message with settings:', settings);
  
  let enhanced = userInput.trim();
  
  // Add greeting based on tone
  let greeting = '';
  switch (settings.tone) {
    case 'formal':
      greeting = 'Dear Team,\n\n';
      break;
    case 'casual':
      greeting = 'Hey,\n\n';
      break;
    case 'friendly':
      greeting = 'Hi,\n\n';
      break;
    case 'persuasive':
      greeting = 'Hello,\n\n';
      break;
  }

  // Enhance based on style
  switch (settings.style) {
    case 'detailed':
      // Add context and elaboration
      if (!enhanced.includes('.') && enhanced.length < 50) {
        enhanced = `I wanted to reach out regarding this matter. ${enhanced}. I believe this approach will work well for our needs.`;
      }
      break;
    case 'concise':
      // Keep it brief
      enhanced = enhanced.split('.')[0]; // Take first sentence if multiple
      break;
    case 'conversational':
      // Make it more natural
      if (!enhanced.toLowerCase().startsWith('i ') && !enhanced.toLowerCase().startsWith('we ')) {
        enhanced = `I wanted to share that ${enhanced.charAt(0).toLowerCase()}${enhanced.slice(1)}`;
      }
      break;
  }

  // Add closing based on tone
  let closing = '';
  switch (settings.tone) {
    case 'formal':
      closing = '\n\nBest regards';
      break;
    case 'casual':
      closing = '\n\nThanks!';
      break;
    case 'friendly':
      closing = '\n\nBest';
      break;
    case 'persuasive':
      closing = '\n\nLooking forward to your response.\n\nBest';
      break;
  }

  // Adjust length
  if (settings.length === 'short') {
    // Remove extra elaboration
    enhanced = enhanced.split('.').slice(0, 2).join('.') + '.';
  } else if (settings.length === 'long') {
    // Add more context if email thread is available
    if (emailThread) {
      enhanced = `Thank you for your email regarding "${emailThread.subject}". ${enhanced}`;
    }
  }

  // Ensure proper punctuation
  if (!enhanced.endsWith('.') && !enhanced.endsWith('!') && !enhanced.endsWith('?')) {
    enhanced += '.';
  }

  const fullMessage = `${greeting}${enhanced}${closing}`;
  console.log('[AI Enhance] Enhancement complete, length:', fullMessage.length);
  
  return fullMessage;
}

// @ts-ignore - Keeping for future use
function generateContextualResponse(emailThread: EmailThread | null, settings: EmailSettings): string {
  if (!emailThread) {
    return enhanceUserMessage('Thank you for your message. I will review and get back to you soon.', null, settings);
  }
  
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

function parseMultipleResponses(aiResponse: string): string[] {
  console.log('[AI Parse] Parsing AI response for multiple options...');
  
  // Try to parse responses formatted with OPTION 1:, OPTION 2:, etc.
  const optionMatches = aiResponse.match(/OPTION \d+:([\s\S]*?)(?=OPTION \d+:|$)/gi);
  
  if (optionMatches && optionMatches.length > 0) {
    console.log('[AI Parse] Found', optionMatches.length, 'formatted options');
    const parsed = optionMatches.map(match => 
      match.replace(/OPTION \d+:/i, '').trim()
    );
    return parsed.filter(r => r.length > 0);
  }
  
  // If AI didn't format properly, split by double newlines or return as single option
  const splits = aiResponse.split(/\n\n\n+/);
  if (splits.length >= 2) {
    console.log('[AI Parse] Split into', splits.length, 'parts by newlines');
    return splits.slice(0, 3).filter(r => r.trim().length > 0);
  }
  
  console.log('[AI Parse] Using entire response as single option');
  return [aiResponse.trim()];
}

async function applyProofreader(text: string): Promise<string> {
  try {
    console.log('[Proofreader] Checking text, length:', text.length);
    
    // Check if Proofreader API is available
    if ((window as any).ai?.writer) {
      const writer = await (window as any).ai.writer.create({
        tone: 'neutral',
        format: 'plain-text',
        length: 'as-is'
      });
      
      const proofread = await writer.write(text, {
        context: 'This is an email message that needs proofreading for grammar and spelling.'
      });
      
      writer.destroy();
      console.log('[Proofreader] ✓ Text proofread');
      return proofread || text;
    }
  } catch (error) {
    console.error('[Proofreader] Error:', error);
  }
  
  console.log('[Proofreader] Using fallback proofreading');
  // Fallback: basic proofreading
  return text
    .replace(/\bi\b/g, 'I')
    .replace(/\s+/g, ' ')
    .trim();
}

async function applyRewriter(text: string, settings: EmailSettings): Promise<string> {
  try {
    console.log('[Rewriter] Rewriting text with tone:', settings.tone);
    
    // Check if Rewriter API is available
    if ((window as any).ai?.rewriter) {
      const rewriter = await (window as any).ai.rewriter.create({
        tone: settings.tone,
        length: settings.length === 'short' ? 'shorter' : settings.length === 'long' ? 'longer' : 'as-is',
        format: 'plain-text'
      });
      
      const rewritten = await rewriter.rewrite(text);
      rewriter.destroy();
      
      console.log('[Rewriter] ✓ Text rewritten');
      return rewritten || text;
    }
  } catch (error) {
    console.error('[Rewriter] Error:', error);
  }
  
  console.log('[Rewriter] Using fallback (no rewrite)');
  // Fallback: return original text
  return text;
}

// @ts-ignore - Utility function for future use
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
