# Privacy-First AI Email Assistant

## Chrome Extension for Google Chrome Built-in AI Challenge 2025

### 🎯 Project Overview

This Chrome Extension demonstrates how client-side AI (Gemini Nano + Chrome AI APIs) can create secure, privacy-respecting productivity tools. The extension reads email threads in Gmail and generates context-aware replies using local AI processing.

### 🚀 Key Features

- **Privacy-First Architecture**: All AI processing happens locally using Gemini Nano and Chrome AI APIs
- **Context-Aware Replies**: Generates intelligent responses based on email thread context
- **Customizable Settings**: Tone (formal, casual, persuasive, friendly), style, and length options
- **Content Polishing**: Built-in proofreader and rewriter using Chrome AI APIs
- **Gmail Integration**: Seamless inline UI with "Generate Reply" button and side panel
- **Offline Capable**: Works without internet connection using local AI models

### 🛠️ Technical Implementation

#### Architecture
- **Frontend**: React + TypeScript + TailwindCSS
- **Extension Framework**: Chrome MV3 (Manifest V3)
- **Build Tool**: Vite + vite-plugin-crx
- **AI Integration**: Gemini Nano + Chrome AI APIs (Prompt, Rewriter, Proofreader)
- **Storage**: chrome.storage.local for settings persistence
- **State Management**: React hooks + Chrome messaging API

#### Core Components

1. **Popup UI** (`src/popup/`)
   - Settings panel for tone, style, and length preferences
   - Status panel showing AI service availability
   - Privacy indicators and connection status

2. **Content Script** (`src/content/`)
   - Extracts email thread data from Gmail
   - Creates inline UI overlay with "Generate Reply" button
   - Manages side panel for AI response generation

3. **AI Integration** (`src/content/ai.ts`)
   - Interfaces with Chrome AI APIs (Prompt, Rewriter, Proofreader)
   - Fallback to Gemini Nano for local processing
   - Context-aware response generation with customizable parameters

4. **Background Service Worker** (`src/background/`)
   - Handles extension lifecycle and communication
   - Manages settings persistence
   - Coordinates between popup and content scripts

### 🔒 Privacy & Security

- **No External API Calls**: All AI processing happens locally
- **No Data Collection**: No user data is collected, stored, or transmitted
- **Local Storage Only**: Settings stored using chrome.storage.local
- **Open Source**: Full source code available for review
- **Transparent Processing**: Users can see exactly what data is processed

### 📦 Installation & Usage

#### Development Setup
```bash
git clone https://github.com/yourusername/privacy-first-ai-email-assistant.git
cd privacy-first-ai-email-assistant
npm install
npm run build
```

#### Chrome Installation
1. Go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked" and select the `dist/` folder
4. Navigate to Gmail and look for "Generate AI Reply" button

#### Usage Flow
1. Open Gmail and navigate to any email thread
2. Click "Generate AI Reply" button below the thread
3. Configure settings in the side panel (tone, style, length)
4. Click "Generate Reply" to create AI-powered response
5. Review, edit, and send the generated content

### 🌟 Chrome AI APIs Integration

The extension leverages Chrome's built-in AI capabilities:

- **Prompt API**: Generates contextual email responses based on thread content
- **Rewriter API**: Creates alternative drafts with different tones and styles
- **Proofreader API**: Fixes grammar, spelling, and clarity issues
- **Gemini Nano**: Provides local AI processing capabilities for offline use

### 🏆 Hackathon Highlights

#### Innovation
- Demonstrates privacy-first AI architecture using local processing
- Shows how Chrome AI APIs can create powerful productivity tools
- Proves that AI can be both powerful and privacy-respecting

#### Technical Excellence
- Professional-quality code with TypeScript, React, and modern tooling
- Modular architecture ready for future enhancements
- Comprehensive error handling and fallback mechanisms

#### User Experience
- Intuitive inline UI that integrates seamlessly with Gmail
- Customizable settings for different communication styles
- Real-time feedback and status indicators

### 📈 Future Enhancements

- **Multi-language Support**: Translation using Chrome Translator API
- **Email Summarization**: AI-powered thread summarization
- **Smart Scheduling**: Integration with calendar APIs
- **Template Library**: Pre-built response templates
- **Analytics Dashboard**: Local usage analytics and insights

### 🤝 Contributing

This project is open source and welcomes contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes with proper testing
4. Submit a pull request

### 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

### 🎥 Demo Video

A 3-minute demo video showcasing:
- Extension installation and setup
- Gmail integration and UI
- AI response generation with different tones
- Privacy features and local processing
- Settings customization and content polishing

### 📞 Contact

- **GitHub**: [Repository Link](https://github.com/yourusername/privacy-first-ai-email-assistant)
- **Email**: your.email@example.com
- **Demo**: [Live Demo Link](https://your-demo-link.com)

---

**Built with ❤️ for the Google Chrome Built-in AI Challenge 2025**

*Demonstrating that AI can be both powerful and privacy-respecting*
