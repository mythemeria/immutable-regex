/*import * as vscode from 'vscode';
import { ImmutableContentProvider } from './content';

type RegexContainer = {
  re: RegExp
  replacement: string
  display: string
  active: boolean
}

export class RegexEditorProvider implements vscode.CustomTextEditorProvider {
  public static register(context: vscode.ExtensionContext): vscode.Disposable {
    const provider = new RegexEditorProvider(context)
    const providerRegistration = vscode.window.registerCustomEditorProvider(RegexEditorProvider.viewType, provider, {supportsMultipleEditorsPerDocument: true})
    return providerRegistration
  }  

  private static readonly viewType = 'immutableRegex.regexEditor'
  private regexArray: Array<RegexContainer> = []
  private text: string = ''

  constructor (private readonly context: vscode.ExtensionContext) {
    context.subscriptions.push(immutableContentProvider)
  }

  public async resolveCustomTextEditor(document: vscode.TextDocument, panel: vscode.WebviewPanel, token: vscode.CancellationToken): Promise<void> {
    console.log(1)
    const changeDocumentSubscription: vscode.Disposable = vscode.workspace.onDidChangeTextDocument(e => {
      //if (e.document.uri.toString() != document.uri.toString()) return
      console.log(2)
      this.reloadEditor(document, panel)
    })

    panel.webview.onDidReceiveMessage(e => {
      console.log(3)
      switch (e.type) {
        case 'apply':
          return
        case 'add':
          return
        case 'delete':
          return
      }
    })

    this.reloadEditor(document, panel)
  }

  private reloadEditor(document: vscode.TextDocument, panel: vscode.WebviewPanel) {
    console.log(4)
    let text = document.getText()

    this.regexArray.forEach((container: RegexContainer) => {
      text = text.replaceAll(container.re, container.replacement)
    })

    panel.webview.postMessage({type: 'update', text: 'test'})
  }
}

*/