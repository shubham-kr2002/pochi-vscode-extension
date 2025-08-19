I'm building a VS Code extension with a chat interface that must have all the features of GitHub Copilot's chat interface (frontend only). Generate a complete, production-ready HTML file with embedded CSS and JavaScript for the webview UI.

### **Core Requirements**

1. **VS Code Integration**:
   - Use `acquireVsCodeApi()` for secure communication with the extension
   - Implement state persistence using `vscode.getState()` and `vscode.setState()`
   - Synchronize with VS Code's active theme (light, dark, high-contrast) using CSS variables

2. **Chat Messages**:
   - Display user and assistant messages in distinct bubbles
   - Render markdown content (including code blocks, tables, lists, links, etc.) in messages
   - Implement syntax highlighting for code blocks (using a lightweight library like Prism.js)
   - Add a copy button for each code block that copies the code to clipboard
   - Include thumbs up/down feedback buttons for assistant messages
   - Show timestamps for each message (in a subtle, non-intrusive way)

3. **Input Area**:
   - Multi-line textarea that auto-resizes (with a max height of 200px)
   - Send button that triggers sending the message
   - Support Shift+Enter for new line, and Enter to send (when not holding Shift)
   - Placeholder text that suggests what the user can ask

4. **Chat History**:
   - Scrollable message history container
   - Auto-scroll to the bottom when new messages are added (unless the user has scrolled up)
   - Maintain scroll position when new messages are added if the user is not at the bottom

5. **Actions**:
   - "Clear chat" button that removes all messages (with confirmation)
   - "New chat" button that starts a fresh conversation (clearing the current one)
   - "Regenerate response" button for the last assistant message (only visible after an assistant message)

6. **State Management**:
   - Persist chat history across VS Code sessions (using VS Code's state API)
   - Handle state hydration on webview load
   - Implement state compression for large chat histories

7. **Additional Features**:
   - Typing indicator (animated dots) when the assistant is generating a response
   - Error messages displayed in a user-friendly way (with a retry button if applicable)
   - System messages (e.g., "Chat cleared" or "New chat started") with distinct styling

8. **Accessibility**:
   - Full keyboard navigation support (Tab, Shift+Tab, Enter, Space, Arrow keys)
   - ARIA attributes for screen readers (roles, labels, live regions)
   - Focus management with visible focus indicators

9. **Performance**:
   - Efficient DOM updates (minimize reflows and repaints)
   - Virtual scrolling for large chat histories (if necessary, but keep it simple for now)
   - Debounce input events to avoid excessive re-renders

10. **Security**:
    - Strict Content Security Policy (CSP) to prevent XSS
    - Sanitize all dynamic content (especially markdown rendering) to prevent injection

### **Design Requirements**

1. **Theming**:
   - Use VS Code's CSS variables for colors, fonts, etc.
   - Support light, dark, and high-contrast themes
   - Ensure proper contrast ratios in all themes

2. **Layout**:
   - Responsive design that adapts to the panel size (min width: 300px)
   - Fixed input area at the bottom
   - Scrollable message history above the input area

3. **Styling**:
   - Modern, clean design similar to Copilot
   - Subtle animations and transitions (e.g., message appearance, button hover)
   - Consistent spacing and typography

### **JavaScript Functionality**

1. **State Management**:
   - Store chat history as an array of message objects
   - Each message object: `{ id: string, role: 'user'|'assistant'|'system', content: string, timestamp: Date, feedback?: 'up'|'down' }`
   - Use `vscode.setState()` to persist the chat history and `vscode.getState()` to restore it

2. **Message Handling**:
   - Send user messages to the extension when the send button is clicked or Enter is pressed
   - Receive messages from the extension (user, assistant, system) and add them to the chat
   - Handle markdown rendering and syntax highlighting for code blocks
   - Implement the copy button for code blocks (copy to clipboard and show a confirmation)

3. **Input Management**:
   - Auto-resize the textarea based on content (with a max height)
   - Clear the input after sending a message
   - Disable the input and send button while waiting for a response (show typing indicator)

4. **Actions**:
   - Clear chat: Remove all messages and show a system message
   - New chat: Same as clear chat but also reset any conversation state
   - Regenerate response: Send a request to the extension to regenerate the last assistant message

5. **Event Handling**:
   - Listen for messages from the extension (using `window.addEventListener('message', ...)`)
   - Send messages to the extension using `vscode.postMessage()`

6. **Error Handling**:
   - Display error messages in the chat
   - Implement retry functionality for failed requests

### **Deliverables**

Generate a single HTML file that includes:
1. Complete HTML structure with semantic elements
2. Embedded CSS with all styling (using VS Code theme variables)
3. Embedded JavaScript with all functionality (including markdown rendering and syntax highlighting)
4. CSP meta tag for security
5. Comprehensive comments explaining the implementation

The code must be production-ready, modular, and follow best practices for VS Code webview development.

### **Libraries to Use**

- For markdown rendering: Use a lightweight library like `marked` (or similar) that can be included via CDN
- For syntax highlighting: Use `Prism.js` (or similar) that can be included via CDN

Note: Since this is a webview, we can include external libraries via CDN, but we must ensure they are loaded securely and that the CSP allows it.

### **Example Structure**

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} https://cdnjs.cloudflare.com; script-src ${webview.cspSource} https://cdnjs.cloudflare.com; font-src ${webview.cspSource};">
  <style>
    /* CSS goes here */
  </style>
</head>
<body>
  <div class="chat-container">
    <div class="message-history" id="message-history"></div>
    <div class="input-container">
      <textarea id="chat-input" placeholder="Ask anything..."></textarea>
      <button id="send-button">Send</button>
    </div>
  </div>

  <!-- Include external libraries -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/marked/4.3.0/marked.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-javascript.min.js"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css" rel="stylesheet" />

  <script>
    // JavaScript goes here
  </script>
</body>
</html>