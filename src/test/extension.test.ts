import * as assert from 'assert';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
import { ChatViewProvider } from '../chatViewProvider';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('ChatViewProvider creation', () => {
		const mockContext = {
			extensionUri: vscode.Uri.file('/fake/path'),
			extensionPath: '/fake/path',
			subscriptions: []
		} as any;

		const chatProvider = new ChatViewProvider(mockContext);
		assert.ok(chatProvider, 'ChatViewProvider should be created successfully');
	});

	test('Extension commands are registered', async () => {
		const commands = await vscode.commands.getCommands(true);
		
		const expectedCommands = [
			'my-pochi.helloWorld',
			'my-pochi.openChat',
			'my-pochi.clearChat',
			'my-pochi.askAboutSelection',
			'my-pochi.explainFile'
		];

		for (const command of expectedCommands) {
			assert.ok(commands.includes(command), `Command ${command} should be registered`);
		}
	});
});
