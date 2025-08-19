import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

/**
 * ChatViewProvider manages the chat webview panel and handles communication
 * between the extension and the webview UI.
 */
export class ChatViewProvider {
    public static readonly viewType = 'pochi.chat';
    private _panel?: vscode.WebviewPanel;
    private _context: vscode.ExtensionContext;
    private _disposables: vscode.Disposable[] = [];

    constructor(private readonly context: vscode.ExtensionContext) {
        this._context = context;
    }

    /**
     * Create and show the chat panel
     */
    public createAndShow(): void {
        const column = vscode.window.activeTextEditor
            ? vscode.ViewColumn.Beside
            : vscode.ViewColumn.One;

        // If panel already exists, just reveal it
        if (this._panel) {
            this._panel.reveal(column);
            return;
        }

        // Create new panel
        this._panel = vscode.window.createWebviewPanel(
            ChatViewProvider.viewType,
            'Pochi Chat',
            column,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: [this._context.extensionUri]
            }
        );

        // Set panel icon
        this._panel.iconPath = {
            light: vscode.Uri.joinPath(this._context.extensionUri, 'media', 'pochi-light.svg'),
            dark: vscode.Uri.joinPath(this._context.extensionUri, 'media', 'pochi-dark.svg')
        };

        // Set initial HTML content
        this._panel.webview.html = this._getHtmlForWebview(this._panel.webview);

        // Send configuration to webview
        this._sendConfiguration();

        // Handle messages from the webview
        this._panel.webview.onDidReceiveMessage(
            (message) => this._handleWebviewMessage(message),
            undefined,
            this._disposables
        );

        // Handle panel disposal
        this._panel.onDidDispose(
            () => this._handlePanelDispose(),
            undefined,
            this._disposables
        );

        // Handle panel visibility changes
        this._panel.onDidChangeViewState(
            () => this._handleVisibilityChange(),
            undefined,
            this._disposables
        );
    }

    /**
     * Send a message to the webview
     */
    public sendMessage(type: string, data?: any): void {
        if (this._panel) {
            this._panel.webview.postMessage({ type, data });
        }
    }

    /**
     * Send a response from the assistant
     */
    public sendAssistantResponse(content: string, messageId?: string): void {
        this.sendMessage('response', { content, messageId });
    }

    /**
     * Send an error message
     */
    public sendError(message: string): void {
        this.sendMessage('error', { message });
    }

    /**
     * Send a system message
     */
    public sendSystemMessage(content: string): void {
        this.sendMessage('systemMessage', { content });
    }

    /**
     * Clear the chat
     */
    public clearChat(): void {
        this.sendMessage('clearChat');
    }

    /**
     * Get the webview instance
     */
    public get webview(): vscode.Webview | undefined {
        return this._panel?.webview;
    }

    /**
     * Check if the webview is visible
     */
    public get visible(): boolean {
        return this._panel?.visible ?? false;
    }

    /**
     * Dispose of resources
     */
    public dispose(): void {
        if (this._panel) {
            this._panel.dispose();
        }

        while (this._disposables.length) {
            const disposable = this._disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }

    /**
     * Handle messages from the webview
     */
    private async _handleWebviewMessage(message: any): Promise<void> {
        const { type, message: userMessage, messageId, feedback } = message;

        try {
            switch (type) {
                case 'sendMessage':
                    await this._handleUserMessage(userMessage, messageId);
                    break;
                
                case 'requestContext':
                    await this._handleContextRequest();
                    break;
                
                case 'clearChat':
                    this._handleClearChatRequest();
                    break;
                
                case 'feedback':
                    await this._handleFeedback(messageId, feedback);
                    break;
                
                case 'regenerate':
                    await this._handleRegenerate(message.userMessage, messageId);
                    break;
                
                case 'retry':
                    await this._handleRetry(userMessage, messageId);
                    break;
                
                default:
                    console.warn(`Unknown message type: ${type}`);
            }
        } catch (error) {
            console.error('Error handling webview message:', error);
            this.sendError('An error occurred while processing your request.');
        }
    }

    /**
     * Handle feedback from user
     */
    private async _handleFeedback(messageId: string, feedback: 'up' | 'down' | null): Promise<void> {
        // Log feedback for analytics or improvement
        console.log(`Feedback for message ${messageId}: ${feedback}`);
        
        // You could send this to an analytics service or use it for model training
        // For now, just acknowledge it
        if (feedback) {
            console.log(`User ${feedback === 'up' ? 'liked' : 'disliked'} the response`);
        }
    }

    /**
     * Handle regenerate request
     */
    private async _handleRegenerate(userMessage: string, originalMessageId: string): Promise<void> {
        // Send typing indicator
        this.sendMessage('typing', { show: true });
        
        try {
            // Get current context
            const context = await this._getCurrentContext();
            
            // Get response delay from configuration
            const config = vscode.workspace.getConfiguration('pochi');
            const responseDelay = config.get<number>('responseDelay', 1500);
            
            // Generate new response
            setTimeout(async () => {
                try {
                    const response = await this._generateResponse(userMessage, context);
                    this.sendMessage('typing', { show: false });
                    this.sendAssistantResponse(response, `regenerated_${originalMessageId}_${Date.now()}`);
                } catch (error) {
                    console.error('Error regenerating response:', error);
                    this.sendMessage('typing', { show: false });
                    this.sendError('Failed to regenerate response. Please try again.');
                }
            }, responseDelay);
            
        } catch (error) {
            console.error('Error handling regenerate:', error);
            this.sendMessage('typing', { show: false });
            this.sendError('Failed to regenerate response. Please try again.');
        }
    }

    /**
     * Handle retry request
     */
    private async _handleRetry(userMessage: string, messageId: string): Promise<void> {
        // Same as regenerate but with different context
        await this._handleRegenerate(userMessage, messageId);
    }

    /**
     * Handle user messages and generate responses
     */
    private async _handleUserMessage(userMessage: string, messageId?: string): Promise<void> {
        try {
            // Get current editor context
            const context = await this._getCurrentContext();
            
            // Get response delay from configuration
            const config = vscode.workspace.getConfiguration('pochi');
            const responseDelay = config.get<number>('responseDelay', 1500);
            
            // Simulate processing delay (replace with actual AI/processing logic)
            setTimeout(async () => {
                try {
                    // Generate response based on context and user message
                    const response = await this._generateResponse(userMessage, context);
                    this.sendAssistantResponse(response, messageId);
                } catch (error) {
                    console.error('Error generating response:', error);
                    this.sendError('Failed to generate response. Please try again.');
                }
            }, responseDelay + Math.random() * 1000); // Add some randomness

        } catch (error) {
            console.error('Error handling user message:', error);
            this.sendError('Failed to process your message. Please try again.');
        }
    }

    /**
     * Get current editor context for AI processing
     */
    private async _getCurrentContext(): Promise<any> {
        const activeEditor = vscode.window.activeTextEditor;
        const context: any = {
            timestamp: new Date().toISOString(),
            workspaceFolder: vscode.workspace.workspaceFolders?.[0]?.uri.fsPath
        };

        if (activeEditor) {
            const document = activeEditor.document;
            const selection = activeEditor.selection;

            context.activeFile = {
                fileName: path.basename(document.fileName),
                filePath: document.fileName,
                language: document.languageId,
                lineCount: document.lineCount
            };

            // Get selected text if any
            if (!selection.isEmpty) {
                context.selectedText = document.getText(selection);
                context.selection = {
                    start: { line: selection.start.line, character: selection.start.character },
                    end: { line: selection.end.line, character: selection.end.character }
                };
            }

            // Get surrounding context (few lines before and after cursor)
            const cursorLine = selection.active.line;
            const startLine = Math.max(0, cursorLine - 5);
            const endLine = Math.min(document.lineCount - 1, cursorLine + 5);
            const contextRange = new vscode.Range(startLine, 0, endLine, document.lineAt(endLine).text.length);
            context.surroundingCode = document.getText(contextRange);
            context.cursorPosition = { line: cursorLine, character: selection.active.character };
        }

        // Get workspace information
        try {
            const workspaceInfo = await this._getWorkspaceInfo();
            context.workspace = workspaceInfo;
        } catch (error) {
            console.warn('Failed to get workspace info:', error);
        }

        return context;
    }

    /**
     * Get workspace information
     */
    private async _getWorkspaceInfo(): Promise<any> {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            return null;
        }

        const info: any = {
            name: workspaceFolder.name,
            path: workspaceFolder.uri.fsPath
        };

        // Try to read package.json for project info
        try {
            const packageJsonPath = path.join(workspaceFolder.uri.fsPath, 'package.json');
            if (fs.existsSync(packageJsonPath)) {
                const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
                info.packageJson = {
                    name: packageJson.name,
                    version: packageJson.version,
                    description: packageJson.description,
                    dependencies: packageJson.dependencies ? Object.keys(packageJson.dependencies) : [],
                    devDependencies: packageJson.devDependencies ? Object.keys(packageJson.devDependencies) : []
                };
            }
        } catch (error) {
            console.warn('Failed to read package.json:', error);
        }

        return info;
    }

    /**
     * Generate AI response (placeholder - replace with actual AI integration)
     */
    private async _generateResponse(userMessage: string, context: any): Promise<string> {
        // This is a placeholder implementation
        // In a real implementation, you would:
        // 1. Send the user message and context to an AI service (OpenAI, Claude, etc.)
        // 2. Process the response
        // 3. Return the formatted response

        // Get configuration settings
        const config = vscode.workspace.getConfiguration('pochi');
        const enableContextualResponses = config.get<boolean>('enableContextualResponses', true);

        const responses = [
            `I understand you're asking about: "${userMessage}". Based on your current context, I can see you're working${context.activeFile ? ` in a ${context.activeFile.language} file (${context.activeFile.fileName})` : ' in VS Code'}.`,
            
            `That's an interesting question about "${userMessage}". ${context.activeFile ? `Looking at your ${context.activeFile.language} code, ` : ''}Here are some thoughts...`,
            
            `Let me help you with "${userMessage}". ${context.selectedText ? 'I can see you have some code selected. ' : ''}${context.workspace?.packageJson ? `This appears to be a ${context.workspace.packageJson.name} project. ` : ''}`,
            
            `Great question! Regarding "${userMessage}", ${context.cursorPosition ? `I notice you're at line ${context.cursorPosition.line + 1}. ` : ''}Here's what I suggest...`
        ];

        // Simulate different response types
        const responseIndex = Math.floor(Math.random() * responses.length);
        let response = responses[responseIndex];

        // Add code example occasionally
        if (Math.random() > 0.7) {
            response += '\n\nHere\'s a code example:\n\n```typescript\n// Example code\nfunction example() {\n    console.log("Hello from Pochi!");\n}\n```';
        }

        // Add context-specific information only if enabled
        if (enableContextualResponses) {
            if (context.activeFile) {
                response += `\n\n💡 **Current file**: ${context.activeFile.fileName} (${context.activeFile.language})`;
            }

            if (context.selectedText) {
                response += `\n\n📋 **Selected text**: ${context.selectedText.substring(0, 100)}${context.selectedText.length > 100 ? '...' : ''}`;
            }
        }

        return response;
    }

    /**
     * Handle context request from webview
     */
    private async _handleContextRequest(): Promise<void> {
        try {
            const context = await this._getCurrentContext();
            this.sendMessage('contextResponse', context);
        } catch (error) {
            console.error('Error getting context:', error);
            this.sendError('Failed to get current context.');
        }
    }

    /**
     * Handle clear chat request
     */
    private _handleClearChatRequest(): void {
        this.clearChat();
        this.sendSystemMessage('Chat cleared. How can I help you?');
    }

    /**
     * Send configuration to webview
     */
    private _sendConfiguration(): void {
        if (this._panel) {
            const config = vscode.workspace.getConfiguration('pochi');
            const configuration = {
                maxHistorySize: config.get<number>('maxHistorySize', 1000),
                enableContextualResponses: config.get<boolean>('enableContextualResponses', true),
                responseDelay: config.get<number>('responseDelay', 1500),
                enableAutoGreeting: config.get<boolean>('enableAutoGreeting', true)
            };
            
            this.sendMessage('configuration', configuration);
        }
    }

    /**
     * Handle panel disposal
     */
    private _handlePanelDispose(): void {
        this._panel = undefined;
        
        // Clean up disposables
        while (this._disposables.length) {
            const disposable = this._disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }

    /**
     * Handle visibility changes
     */
    private _handleVisibilityChange(): void {
        if (this._panel?.visible) {
            // Panel became visible - could refresh context or state
            // Send welcome message if configured
            const config = vscode.workspace.getConfiguration('pochi');
            const enableAutoGreeting = config.get<boolean>('enableAutoGreeting', true);
            
            if (enableAutoGreeting) {
                setTimeout(() => {
                    this.sendSystemMessage(
                        'Welcome back to Pochi! 🐕 I\'m ready to help with your code!'
                    );
                }, 500);
            }
        }
    }

    /**
     * Generate the HTML content for the webview
     */
    private _getHtmlForWebview(webview: vscode.Webview): string {
        try {
            // Get configuration
            const config = vscode.workspace.getConfiguration('pochi');
            const enableTypingIndicator = config.get<boolean>('enableTypingIndicator', true);
            const enableFeedback = config.get<boolean>('enableFeedback', true);
            const enableMarkdown = config.get<boolean>('enableMarkdown', true);
            const enableSyntaxHighlighting = config.get<boolean>('enableSyntaxHighlighting', true);
            const responseDelay = config.get<number>('responseDelay', 1500);

            // Read the HTML file
            const htmlPath = path.join(this._context.extensionPath, 'src', 'webview', 'chat.html');
            let html = fs.readFileSync(htmlPath, 'utf8');

            // Update CSP to include webview specific nonce
            const nonce = this._getNonce();
            html = html.replace(
                '<meta http-equiv="Content-Security-Policy"',
                `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src https: data:; script-src 'nonce-${nonce}' 'unsafe-inline'; style-src 'unsafe-inline';" /><meta http-equiv="Content-Security-Policy"`
            );

            // Add nonce to script tag
            html = html.replace('<script>', `<script nonce="${nonce}">`);

            // Replace configuration placeholders if they exist
            html = html.replace(/\$\{enableTypingIndicator\}/g, enableTypingIndicator.toString());
            html = html.replace(/\$\{enableFeedback\}/g, enableFeedback.toString());
            html = html.replace(/\$\{enableMarkdown\}/g, enableMarkdown.toString());
            html = html.replace(/\$\{enableSyntaxHighlighting\}/g, enableSyntaxHighlighting.toString());
            html = html.replace(/\$\{responseDelay\}/g, responseDelay.toString());

            return html;
        } catch (error) {
            console.error('Error loading HTML file:', error);
            return this._getErrorHtml('Failed to load chat interface');
        }
    }

    /**
     * Generate a nonce for CSP
     */
    private _getNonce(): string {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 32; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    }

    /**
     * Generate error HTML
     */
    private _getErrorHtml(message: string): string {
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Pochi Chat - Error</title>
                <style>
                    body {
                        font-family: var(--vscode-font-family);
                        color: var(--vscode-foreground);
                        background-color: var(--vscode-editor-background);
                        padding: 20px;
                        text-align: center;
                    }
                    .error {
                        color: var(--vscode-errorForeground);
                        margin: 20px 0;
                    }
                </style>
            </head>
            <body>
                <h2>🐕 Pochi Chat</h2>
                <div class="error">${message}</div>
                <p>Please check the extension logs for more information.</p>
            </body>
            </html>
        `;
    }
}
