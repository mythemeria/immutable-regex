import * as vscode from 'vscode'
import { ImmutableTextDocument } from './document';

export class ImmutableContentProvider implements vscode.TextDocumentContentProvider {
  private _onDidChange: vscode.EventEmitter<vscode.Uri>
  readonly onDidChange: vscode.Event<vscode.Uri>
  private initializedDocs = new Map<vscode.Uri, ImmutableTextDocument>()
  private disposables: Array<vscode.Disposable> = []
  
  constructor () {
    this._onDidChange = new vscode.EventEmitter()
    this.onDidChange = this._onDidChange.event
  }

  update(uri: vscode.Uri): void {
    this._onDidChange.fire(uri)
  }
 
  provideTextDocumentContent(uri: vscode.Uri, token: vscode.CancellationToken): vscode.ProviderResult<string> {
    let document = this.initializedDocs.get(uri)
    if (document) return document.getText()

    const originalUri = vscode.Uri.from({
      scheme: 'file',
      authority: uri.authority,
      path: uri.path,
      query: uri.query,
      fragment: uri.fragment
    })

    vscode.workspace.openTextDocument(originalUri).then((doc: vscode.TextDocument) => {
      const immutableDoc = new ImmutableTextDocument(doc, uri)
      this.disposables.push(immutableDoc.onDidChange(e => this.update(e)))
      this.initializedDocs.set(uri, immutableDoc)
    })

    return ''
  }

  dispose() {
    this.disposables.forEach(item => item.dispose())
  }
}