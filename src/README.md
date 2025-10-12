# Privacy-First AI Email Assistant

## Chrome Extension for Google Chrome Built-in AI Challenge 2025

A privacy-first AI email assistant Chrome Extension that generates context-aware replies using Gemini Nano and Chrome's built-in AI APIs, with all processing happening locally on your device.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Google Chrome browser
- Chrome AI APIs enabled (for full functionality)

### Installation

1. **Clone and install**

   ```bash
   git clone https://github.com/yourusername/privacy-first-ai-email-assistant.git
   cd privacy-first-ai-email-assistant
   npm install
   ```

2. **Build the extension**

   ```bash
   npm run build
   ```

3. **Load in Chrome**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist/` folder

4. **Use the extension**
   - Open Gmail (mail.google.com)
   - Look for "Generate AI Reply" button in email threads
   - Click extension icon for settings

## 🎯 Features

- **Privacy-First**: All AI processing happens locally
- **Context-Aware**: Generates intelligent responses based on email threads
- **Customizable**: Choose tone, style, and length preferences
- **Content Polishing**: Built-in proofreader and rewriter
- **Gmail Integration**: Seamless inline UI integration
- **Offline Capable**: Works without internet using local AI

## 🛠️ Development

```bash
npm run dev      # Development server
npm run build    # Production build
npm run lint     # Code linting
npm run format   # Code formatting
```

## 📁 Project Structure

```
src/
├── manifest.json          # Chrome extension manifest
├── popup/                 # Extension popup UI (React)
├── content/               # Content scripts for Gmail
├── background/            # Service worker
├── types/                 # TypeScript definitions
└── utils/                 # Utility functions
```

## 🔒 Privacy

- No external API calls
- No data collection
- Local storage only
- Open source code

## 📄 License

MIT License - see [LICENSE](LICENSE) file

## 🏆 Hackathon

Built for Google Chrome Built-in AI Challenge 2025

## Attributions:

Freepik and flaticon for icons (https://www.flaticon.com/free-icons/chrome)

---

**Built with ❤️ for privacy-first AI productivity**
