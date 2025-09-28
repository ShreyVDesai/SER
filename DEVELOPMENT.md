# Development Guide

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager
- Google Chrome browser
- Chrome AI APIs enabled (for full functionality)

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/privacy-first-ai-email-assistant.git
cd privacy-first-ai-email-assistant

# Install dependencies
npm install

# Build the extension
npm run build
```

### Development Workflow

1. **Start development server**
   ```bash
   npm run dev
   ```

2. **Load extension in Chrome**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist/` folder

3. **Test the extension**
   - Navigate to Gmail (mail.google.com)
   - Open an email thread
   - Look for the "Generate AI Reply" button
   - Click the extension icon to access settings

## Project Structure

```
src/
├── manifest.json              # Chrome extension manifest
├── popup/                     # Extension popup UI
│   ├── App.tsx               # Main popup component
│   ├── components/           # React components
│   │   ├── SettingsPanel.tsx # Settings configuration
│   │   └── StatusPanel.tsx   # Status and quick actions
│   ├── main.tsx             # Popup entry point
│   └── index.css            # Popup styles
├── content/                  # Content scripts
│   ├── content.ts           # Main content script
│   ├── ai.ts               # AI integration logic
│   ├── ui.ts               # UI components
│   └── content.css          # Content script styles
├── background/              # Service worker
│   └── background.ts       # Background script
├── types/                  # TypeScript definitions
│   └── email.ts           # Email-related types
└── utils/                  # Utility functions
    ├── helpers.ts         # General helper functions
    ├── storage.ts         # Chrome storage utilities
    └── messaging.ts       # Chrome messaging utilities
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## Code Quality

### Linting
The project uses ESLint with TypeScript support:
```bash
npm run lint
npm run lint:fix
```

### Formatting
Code is formatted using Prettier:
```bash
npm run format
```

### Type Checking
TypeScript type checking:
```bash
npm run type-check
```

## Chrome Extension Development

### Manifest V3
The extension uses Chrome Manifest V3 with:
- Service worker background script
- Content scripts for Gmail integration
- Popup UI for settings
- Proper permissions for Gmail access

### Permissions
Required permissions in `manifest.json`:
- `storage` - For settings persistence
- `activeTab` - For current tab access
- `scripting` - For content script injection
- `host_permissions` - For Gmail access

### Content Scripts
Content scripts run in the context of Gmail pages:
- Extract email thread data
- Create inline UI elements
- Handle user interactions
- Communicate with background script

### Background Service Worker
Handles:
- Extension lifecycle events
- Settings persistence
- Communication between components
- Chrome API interactions

## AI Integration

### Chrome AI APIs
The extension integrates with Chrome's built-in AI APIs:
- **Prompt API**: Generate contextual responses
- **Rewriter API**: Create alternative drafts
- **Proofreader API**: Fix grammar and spelling

### Gemini Nano
Fallback to Gemini Nano for local AI processing:
- Offline capability
- Privacy-first approach
- No external API calls

### AI Response Generation
Process flow:
1. Extract email thread context
2. Build prompt with user preferences
3. Generate response using AI APIs
4. Apply proofreader if enabled
5. Apply rewriter if enabled
6. Return polished response

## Testing

### Manual Testing
1. Load extension in Chrome
2. Navigate to Gmail
3. Test email thread extraction
4. Test AI response generation
5. Test settings persistence
6. Test UI interactions

### Automated Testing
```bash
# Run tests (when implemented)
npm test
```

## Debugging

### Chrome DevTools
- Use Chrome DevTools for popup debugging
- Use content script debugging for Gmail integration
- Check background script logs in extension page

### Console Logging
The extension includes comprehensive logging:
- AI API calls and responses
- Email thread extraction
- Settings changes
- Error handling

### Common Issues
1. **Content script not loading**: Check manifest permissions
2. **AI APIs not available**: Ensure Chrome AI APIs are enabled
3. **Gmail integration issues**: Verify Gmail selectors are correct
4. **Settings not persisting**: Check chrome.storage permissions

## Deployment

### Chrome Web Store
1. Build the extension: `npm run build`
2. Create Chrome Web Store developer account
3. Package the `dist/` folder as ZIP
4. Upload with required metadata
5. Submit for review

### Manual Distribution
Users can install manually by:
1. Downloading source code
2. Building with `npm run build`
3. Loading `dist/` folder as unpacked extension

## Contributing

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Implement proper error handling
- Add comprehensive comments

### Pull Request Process
1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Run linting and formatting
5. Submit pull request

### Commit Messages
Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation
- `style:` for formatting
- `refactor:` for code refactoring

## Troubleshooting

### Build Issues
- Ensure Node.js version is 18+
- Clear node_modules and reinstall
- Check for TypeScript errors

### Runtime Issues
- Check Chrome extension console
- Verify Gmail page structure
- Test AI API availability
- Check storage permissions

### Performance Issues
- Monitor memory usage
- Optimize content script injection
- Implement proper cleanup
- Use efficient DOM queries

## Resources

### Documentation
- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Chrome AI APIs](https://developer.chrome.com/docs/ai/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

### Tools
- [Chrome Extension CLI](https://github.com/cezaraugusto/chrome-extension-cli)
- [Chrome Extension Boilerplate](https://github.com/lxieyang/chrome-extension-boilerplate-react)
- [Vite Plugin CRX](https://github.com/antfu/vite-plugin-crx)

---

**Happy coding! 🚀**
