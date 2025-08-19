// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { ChatViewProvider } from './chatViewProvider';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "my-pochi" is now active!');

	// Create chat view provider
	const chatViewProvider = new ChatViewProvider(context);

	// Register commands
	const helloWorldDisposable = vscode.commands.registerCommand('my-pochi.helloWorld', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from pochi!');
	});

	// Command to open chat view
	const openChatDisposable = vscode.commands.registerCommand('my-pochi.openChat', () => {
		// Create and show the chat panel
		chatViewProvider.createAndShow();
	});

	// Command to clear chat
	const clearChatDisposable = vscode.commands.registerCommand('my-pochi.clearChat', () => {
		chatViewProvider.clearChat();
		vscode.window.showInformationMessage('Chat cleared!');
	});

	// Command to ask about current selection
	const askAboutSelectionDisposable = vscode.commands.registerCommand('my-pochi.askAboutSelection', async () => {
		const editor = vscode.window.activeTextEditor;
		if (editor && !editor.selection.isEmpty) {
			const selectedText = editor.document.getText(editor.selection);
			const truncatedText = selectedText.length > 100 ? 
				selectedText.substring(0, 100) + '...' : selectedText;
			
			// Create and show chat panel first
			chatViewProvider.createAndShow();
			
			// Send a system message about the selection
			setTimeout(() => {
				chatViewProvider.sendSystemMessage(
					`User selected code: "${truncatedText}". Feel free to ask me about this selection!`
				);
			}, 500);
		} else {
			vscode.window.showWarningMessage('Please select some code first.');
		}
	});

	// Command to explain current file
	const explainFileDisposable = vscode.commands.registerCommand('my-pochi.explainFile', async () => {
		const editor = vscode.window.activeTextEditor;
		if (editor) {
			const fileName = editor.document.fileName;
			const language = editor.document.languageId;
			
			// Create and show chat panel first
			chatViewProvider.createAndShow();
			
			// Send a system message to explain the file
			setTimeout(() => {
				chatViewProvider.sendSystemMessage(
					`User wants to understand the current ${language} file: ${fileName}. Please provide an explanation!`
				);
			}, 500);
		} else {
			vscode.window.showWarningMessage('Please open a file first.');
		}
	});

	// Register status bar item
	const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
	statusBarItem.text = '$(comment-discussion) Pochi';
	statusBarItem.tooltip = 'Open Pochi Chat';
	statusBarItem.command = 'my-pochi.openChat';
	statusBarItem.show();

	// Add to subscriptions for proper disposal
	context.subscriptions.push(
		helloWorldDisposable,
		openChatDisposable,
		clearChatDisposable,
		askAboutSelectionDisposable,
		explainFileDisposable,
		statusBarItem,
		chatViewProvider // Add the provider itself for disposal
	);

	// Show welcome message when extension activates and chat is opened
	// The welcome message is now handled by the panel visibility change handler
}

// This method is called when your extension is deactivated
export function deactivate() {}
