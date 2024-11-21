/*import * as vscode from 'vscode';
import { ImmutableContentProvider } from './content';

export function activate(context: vscode.ExtensionContext) {
	const provider = new ImmutableContentProvider()
	const providerRegistration = vscode.workspace.registerTextDocumentContentProvider('immutable', provider)

	let disposable = vscode.commands.registerCommand('immutableRegex.start', async () => {
		const activeEditor = vscode.window.activeTextEditor
		if (!activeEditor) return

		const actualUri = activeEditor.document.uri
		if (actualUri.scheme != 'file') return

		const virtualUri = vscode.Uri.from({
			scheme: 'immutable',
			authority: actualUri.authority,
			path: actualUri.path,
			query: actualUri.query,
			fragment: actualUri.fragment,
		})

		const doc = await vscode.workspace.openTextDocument(virtualUri)
		vscode.window.showTextDocument(virtualUri, {
			preview: true,
			viewColumn: vscode.ViewColumn.Two
		})
	})

	context.subscriptions.push(disposable)
	context.subscriptions.push(providerRegistration)*/





	/*context.subscriptions.push(RegexEditorProvider.register(context))
	context.subscriptions.push(vscode.commands.registerCommand('immutableRegex.openEditor', async () => {
		const activeEditor = vscode.window.activeTextEditor
		if (!activeEditor) return
		vscode.commands.executeCommand('vscode.openWith', activeEditor.document.uri, 'immutableRegex.regexEditor')
	}))

	context.subscriptions.push(vscode.commands.registerCommand('immutableRegex.reloadFile'))*/
//}