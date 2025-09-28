# AI Email Assistant Chrome Extension

A privacy-first AI email assistant Chrome Extension built for the Google Chrome Built-in AI Challenge 2025. This extension uses Gemini Nano and Chrome's built-in AI APIs to generate context-aware email replies while keeping all data processing local to your device.

## 🚀 Features

- **Privacy-First Design**: All AI processing happens locally using Gemini Nano and Chrome AI APIs
- **Context-Aware Replies**: Generates intelligent responses based on email thread context
- **Customizable Tone & Style**: Choose from formal, casual, persuasive, or friendly tones
- **Content Polishing**: Built-in proofreader and rewriter using Chrome AI APIs
- **Gmail Integration**: Seamlessly integrates with Gmail's interface
- **Offline Capable**: Works without internet connection using local AI models

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + TailwindCSS
- **Extension Framework**: Chrome MV3 (Manifest V3)
- **Build Tool**: Vite + vite-plugin-crx
- **AI**: Gemini Nano + Chrome AI APIs (Prompt, Rewriter, Proofreader)
- **Storage**: chrome.storage.local
- **State Management**: React hooks + Chrome messaging API

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Google Chrome browser
- Chrome AI APIs enabled (for full functionality)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/privacy-first-ai-email-assistant.git
   cd privacy-first-ai-email-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the extension**
   ```bash
   npm run build
   ```

4. **Load the extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" in the top right
   - Click "Load unpacked" and select the `dist` folder
   - The extension should now appear in your extensions list

5. **Test the extension**
   - Navigate to Gmail (mail.google.com)
   - Open an email thread
   - Look for the "Generate AI Reply" button
   - Click the extension icon to access settings

## 🎯 Usage

### Basic Usage

1. **Open Gmail** and navigate to any email thread
2. **Click "Generate AI Reply"** button that appears below the email thread
3. **Configure settings** in the side panel:
   - Choose tone (formal, casual, persuasive, friendly)
   - Select style (concise, detailed, conversational)
   - Set length (short, medium, long)
   - Enable/disable proofreader and rewriter
4. **Click "Generate Reply"** to create an AI-powered response
5. **Review and edit** the generated response as needed
6. **Send** your email with the AI-generated content

### Settings Panel

Access the extension settings by clicking the extension icon in your Chrome toolbar:

- **Tone Settings**: Choose the communication style
- **Style Settings**: Control the writing approach
- **Length Settings**: Set response length preferences
- **AI Features**: Toggle proofreader and rewriter
- **Status**: Check connection and AI service availability

## 🔧 Development

### Project Structure

```
src/
├── manifest.json          # Chrome extension manifest
├── popup/                 # Extension popup UI
│   ├── App.tsx           # Main popup component
│   ├── components/       # React components
│   └── main.tsx         # Popup entry point
├── content/              # Content scripts
│   ├── content.ts       # Main content script
│   ├── ai.ts           # AI integration logic
│   └── ui.ts           # UI components
├── background/          # Service worker
│   └── background.ts   # Background script
├── types/              # TypeScript type definitions
│   └── email.ts       # Email-related types
└── utils/              # Utility functions
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

### Building for Production

```bash
npm run build
```

The built extension will be in the `dist/` folder, ready for Chrome Web Store submission.

## 🔒 Privacy & Security

This extension is designed with privacy as a core principle:

- **No External API Calls**: All AI processing happens locally using Chrome AI APIs and Gemini Nano
- **No Data Collection**: No user data is collected, stored, or transmitted
- **Local Storage Only**: Settings are stored locally using chrome.storage.local
- **Open Source**: Full source code is available for review

## 🌟 Chrome AI APIs Integration

The extension leverages Chrome's built-in AI capabilities:

- **Prompt API**: Generates contextual email responses
- **Rewriter API**: Creates alternative drafts with different tones
- **Proofreader API**: Fixes grammar, spelling, and clarity issues
- **Gemini Nano**: Provides local AI processing capabilities

## 🚀 Deployment

### Chrome Web Store

1. Build the extension: `npm run build`
2. Create a Chrome Web Store developer account
3. Package the `dist/` folder as a ZIP file
4. Upload to Chrome Web Store with required metadata
5. Submit for review

### Manual Installation

Users can install the extension manually by:
1. Downloading the source code
2. Building with `npm run build`
3. Loading the `dist/` folder as an unpacked extension

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests: `npm run lint && npm run type-check`
5. Commit your changes: `git commit -m 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Hackathon Submission

This project was built for the Google Chrome Built-in AI Challenge 2025. Key highlights:

- **Privacy-First Architecture**: Demonstrates how client-side AI can create secure productivity tools
- **Professional Quality**: Built with TypeScript, React, and modern development practices
- **Scalable Design**: Modular architecture ready for future enhancements
- **Open Source**: MIT licensed for community contribution

## 📞 Support

For questions, issues, or contributions:

- **Issues**: [GitHub Issues](https://github.com/yourusername/privacy-first-ai-email-assistant/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/privacy-first-ai-email-assistant/discussions)
- **Email**: your.email@example.com

## 🙏 Acknowledgments

- Google Chrome team for the AI APIs
- React and TypeScript communities
- Open source contributors
- Chrome Extension development community

---

**Built with ❤️ for the Google Chrome Built-in AI Challenge 2025**