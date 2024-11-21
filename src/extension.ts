import * as vscode from 'vscode';
import { RegexEditor } from './editor';

export function activate(context: vscode.ExtensionContext) {
	const editorViewType = 'immutableRegex.regexEditor'
	const editorProvider = new RegexEditor(context)
	context.subscriptions.push(vscode.window.registerCustomEditorProvider(editorViewType, editorProvider))

	const startEditor = vscode.commands.registerCommand('immutableRegex.start', async () => {
		const activeEditor = vscode.window.activeTextEditor
		if (!activeEditor) return

		vscode.window.showTextDocument(activeEditor.document.uri, {
			preview: false,
			viewColumn: vscode.ViewColumn.Two
		})
	})

	context.subscriptions.push(startEditor)
}
