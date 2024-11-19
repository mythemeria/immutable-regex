/*import * as vscode from 'vscode'
import { ImmutableDocument } from './document'

export class ImmutableEditor implements vscode.CustomTextEditorProvider {
  private immutableContentProvider

  constructor (private readonly context: vscode.ExtensionContext) {
    context.subscriptions.push(immutableContentProvider)
  }

  resolveCustomTextEditor(original: vscode.TextDocument, panel: vscode.WebviewPanel, token: vscode.CancellationToken): Thenable<void> | void {
    const modified: ImmutableDocument = new ImmutableDocument(original)
    const changeDocumentSubscription: vscode.Disposable = vscode.workspace.onDidChangeTextDocument(e => {
      if (e.document.uri.toString() != original.uri.toString()) return
      modified.updateContent(original.getText())
    })
  }
}*/


