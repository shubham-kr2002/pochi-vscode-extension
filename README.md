# Pochi - Advanced AI Chat Extension

An advanced AI chat interface for Visual Studio Code that provides GitHub Copilot-level functionality with enhanced features including markdown rendering, syntax highlighting, feedback systems, and comprehensive context awareness.

## ✨ Features

### 🎯 Core Chat Functionality
- **Tab-based Chat Interface**: Opens in new tabs for better workflow integration
- **Context-Aware Responses**: Automatically includes current file, selection, and workspace context
- **Real-time Typing Indicators**: Visual feedback during response generation
- **Message History**: Persistent chat history with configurable limits

### 🎨 Rich Content Support
- **Markdown Rendering**: Full markdown support using marked.js library
- **Syntax Highlighting**: Code block highlighting with Prism.js for 100+ languages
- **Theme Integration**: Automatically syncs with VS Code light/dark themes
- **Responsive Design**: Optimized for different panel sizes

### 💬 Interactive Features
- **Feedback System**: Thumbs up/down buttons for response quality
- **Regenerate Responses**: Get alternative responses for the same question
- **Retry on Errors**: Automatic retry mechanism for failed requests
- **Confirmation Modals**: User confirmation for destructive actions
- **Message Actions**: Copy, regenerate, and feedback options per message

### ⚙️ Customization Options
- **Configurable Response Delay**: Simulate realistic thinking time
- **Toggle Features**: Enable/disable typing indicators, feedback, markdown, etc.
- **Context Control**: Choose what context to include in responses
- **History Management**: Configurable message history size

## 🚀 Getting Started

### Installation
1. Install from VS Code Marketplace (coming soon)
2. Or install from VSIX file

### Usage
1. Open command palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
2. Run "Open Pochi Chat" command
3. Start chatting with the AI assistant

### Keyboard Shortcuts
- `Ctrl+Shift+Alt+P` (`Cmd+Shift+Alt+P` on Mac): Open Pochi Chat
- `Ctrl+Shift+Q` (`Cmd+Shift+Q` on Mac): Ask about current selection

## ⚙️ Configuration

Access settings via `File > Preferences > Settings` and search for "Pochi":

### Chat Behavior
- `pochi.responseDelay`: Response delay in milliseconds (500-5000ms, default: 1500ms)
- `pochi.enableAutoGreeting`: Show welcome message when chat opens (default: true)
- `pochi.maxHistorySize`: Maximum messages in history (100-5000, default: 1000)
- `pochi.enableContextualResponses`: Include file context in responses (default: true)

### UI Features
- `pochi.enableTypingIndicator`: Show typing animation (default: true)
- `pochi.enableFeedback`: Enable thumbs up/down buttons (default: true)
- `pochi.enableMarkdown`: Enable markdown rendering (default: true)
- `pochi.enableSyntaxHighlighting`: Enable code syntax highlighting (default: true)

## 🎯 Context Awareness

Pochi automatically analyzes your current VS Code context to provide relevant responses:

- **Current File**: File content, language, and location
- **Selected Text**: Any text you have selected in the editor
- **Workspace**: Project structure and relevant files
- **Git Information**: Current branch and recent changes

## 💡 Commands

| Command | Description | Shortcut |
|---------|-------------|----------|
| `Open Pochi Chat` | Open the chat interface in a new tab | `Ctrl+Shift+Alt+P` |
| `Clear Chat` | Clear the current chat history | - |
| `Ask Pochi About Selection` | Ask about selected text | `Ctrl+Shift+Q` |
| `Ask Pochi to Explain This File` | Get file explanation | - |

## 🛠️ Development

### Prerequisites
- Node.js 16+ 
- VS Code 1.103+

### Setup
```bash
git clone <repository>
cd my-pochi
npm install
```

### Building
```bash
npm run compile    # Build once
npm run watch      # Watch mode
npm run package    # Production build
```

### Testing
```bash
npm run test       # Run all tests
npm run lint       # Run linter
```

## 🎨 Features in Detail

### Markdown Support
- **Headers**: # ## ### #### ##### ######
- **Emphasis**: *italic* **bold** ***bold italic***
- **Lists**: Ordered and unordered lists with nesting
- **Links**: [text](url) and automatic link detection
- **Code**: Inline `code` and fenced code blocks
- **Tables**: Full table support with alignment
- **Blockquotes**: > quoted text
- **Horizontal Rules**: ---

### Syntax Highlighting
Supports 100+ programming languages including:
- JavaScript/TypeScript
- Python, Java, C#, C++
- HTML, CSS, SCSS
- JSON, YAML, XML
- Shell, PowerShell
- And many more...

### Feedback System
- **Thumbs Up/Down**: Rate response quality
- **Regenerate**: Get alternative responses
- **Copy**: Copy responses to clipboard
- **Retry**: Retry failed requests
- **Clear Confirmations**: Prevent accidental data loss

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔧 Troubleshooting

### Common Issues

**Chat doesn't open**: 
- Check VS Code version (requires 1.103+)
- Try reloading the window (`Ctrl+R`)

**Markdown not rendering**:
- Check `pochi.enableMarkdown` setting
- Ensure internet connection for external libraries

**Syntax highlighting not working**:
- Check `pochi.enableSyntaxHighlighting` setting
- Verify code block language is supported

### Reset Extension
If you encounter persistent issues:
1. Disable the extension
2. Reload VS Code
3. Re-enable the extension

## 📞 Support

- Create an issue on GitHub
- Check existing issues for solutions
- Review configuration settings

---

**Made with ❤️ for VS Code developers**
