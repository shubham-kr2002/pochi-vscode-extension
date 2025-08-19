I'm building a VS Code extension with a Copilot-like chat interface. Generate the complete frontend code (HTML/CSS/JS) for the chat webview UI with the following detailed requirements:

### **Core Architecture**
1. **Single HTML file structure** with embedded CSS and JavaScript
2. **VS Code webview integration** using `acquireVsCodeApi()`
3. **Responsive design** that adapts to panel resizing (min 300px width)
4. **Theme synchronization** with VS Code's active theme (light/dark/high-contrast)
5. **State persistence** using `vscode.getState()`/`setState()`

### **UI Components**
1. **Chat Container**:
   - Full-height scrolling area with message history
   - Smooth scroll behavior with momentum
   - Auto-scroll to bottom on new messages
   - Virtual scrolling preparation for large histories

2. **Message Display**:
   - User messages: Right-aligned, distinct styling
   - Assistant messages: Left-aligned, different styling
   - System messages: Centered, muted styling
   - Message timestamps and status indicators
   - Code block rendering with syntax highlighting placeholder

3. **Input Area**:
   - Auto-resizing textarea (max 4 lines height)
   - Send button with hover/active states
   - Support for Shift+Enter for new lines
   - Character counter and input validation
   - Placeholder text with helpful hints

### **Styling Requirements**
1. **VS Code Theme Integration**:
   - Use CSS variables: `--vscode-editor-background`, `--vscode-editor-foreground`, `--vscode-button-background`, etc.
   - Theme-specific overrides for light/dark/high-contrast modes
   - Consistent spacing and typography with VS Code

2. **Modern Design**:
   - Clean, minimalist interface similar to Copilot
   - Subtle animations and transitions
   - Proper visual hierarchy
   - Accessible color contrast ratios

3. **Responsive Behavior**:
   - Fluid layout that adapts to panel size
   - Touch-friendly interaction areas
   - Proper handling of narrow panels

### **JavaScript Functionality**
1. **State Management**:
   - Persistent chat history using VS Code's state API
   - Message object structure: `{role: 'user'|'assistant'|'system', content: string, timestamp: Date}`
   - State hydration on webview load
   - State compression for large histories

2. **Message Handling**:
   - Send messages to extension on button click or Enter key
   - Receive and display messages from extension
   - Message queuing for offline scenarios
   - Error handling for failed messages

3. **Input Management**:
   - Auto-resize textarea with performance optimization
   - Input validation and sanitization
   - Draft persistence across sessions
   - Keyboard shortcuts (Enter to send, Shift+Enter for new line)

4. **UI Interactions**:
   - Smooth scrolling with position restoration
   - Message animations with entrance effects
   - Loading indicators during processing
   - Copy button for code blocks

### **Accessibility & Performance**
1. **Accessibility**:
   - Full keyboard navigation support
   - ARIA attributes for screen readers
   - Focus management with visible indicators
   - High contrast mode support

2. **Performance**:
   - Efficient DOM updates with minimal reflows
   - Debounced input handling
   - Lazy loading for non-critical resources
   - Memory leak prevention

### **Security & Error Handling**
1. **Security**:
   - Strict Content Security Policy (CSP)
   - Input sanitization to prevent XSS
   - Secure communication with extension

2. **Error Handling**:
   - Graceful degradation for failures
   - User-friendly error messages
   - Recovery mechanisms for state corruption
   - Debug information for development

### **Browser Compatibility**
- Chromium-based browsers (VS Code's target)
- Progressive enhancement for older versions
- Vendor prefixes where necessary

### **Deliverables**
Generate a single, production-ready HTML file containing:
1. Complete HTML structure with semantic elements
2. Embedded CSS with all styling and theming
3. Embedded JavaScript with all functionality
4. Comprehensive comments explaining implementation
5. CSP meta tag for security

The code should be modular, maintainable, and follow VS Code extension best practices. Include detailed explanations of complex parts and design decisions.