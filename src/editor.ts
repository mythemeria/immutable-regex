import * as vscode from 'vscode'
import { RegexContainer, RegexDisplayContainer } from './types'
import { getNonce } from './util'
import { FindReplaceData } from './frdata'

export class RegexEditor implements vscode.CustomTextEditorProvider {
  constructor (private readonly context: vscode.ExtensionContext) {}

  public async resolveCustomTextEditor(document: vscode.TextDocument, panel: vscode.WebviewPanel, _token: vscode.CancellationToken): Promise<void> {
    let regexData: FindReplaceData = new FindReplaceData(document)
    console.log(3)
    
    panel.webview.options = { enableScripts: true }
    panel.webview.html = this.getWebviewHTML(panel.webview)

    function updateWebviewText(text: string) {
      console.log(7)
      console.log(text)
      panel.webview.postMessage({type: 'updateText', text: text})
    }

    function updateWebviewRegex(data: Array<RegexDisplayContainer>) {
      panel.webview.postMessage({type: 'updateRegex', data: data})
    }

    const changeDocumentSubscription = vscode.workspace.onDidChangeTextDocument(e => {
      console.log(e.document.uri.toString(), document.uri.toString())
      if (e.document.uri.toString() == document.uri.toString()) updateWebviewText(regexData.getText())
    })

    panel.onDidDispose(() => changeDocumentSubscription.dispose())

    panel.webview.onDidReceiveMessage(e => {
      console.log(5)
      switch (e.type) {
        case 'newRegex':
          regexData.addRegex(e.re, e.idx)
          updateWebviewRegex(regexData.getData())
          break
        case 'removeRegex':
          regexData.removeRegex(e.idx)
          updateWebviewRegex(regexData.getData())
          break
        case 'applyRegex':
          break
        case 'updateModel':
          console.log(e, e.data)
          break
      }
      updateWebviewText(regexData.getText())
      updateWebviewRegex(regexData.getData())
    })

    updateWebviewText(regexData.getText())
    updateWebviewRegex(regexData.getData())
  }

  getWebviewHTML(webview: vscode.Webview): string {
    const findReplaceScriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'components', 'findreplace.js'))
    const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'editor.js'))
    const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'style.css'))
    const vsstyleUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'vscode.css'))
    const styleResetUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'reset.css'))
    const codiconsUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'node_modules', '@vscode/codicons', 'dist', 'codicon.css'));
    const findReplaceNonce = getNonce()
    const scriptNonce = getNonce()

    return /* html */`
			<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">

				<!--
				Use a content security policy to only allow loading images from https or from our extension directory,
				and only allow scripts that have a specific nonce.
				-->
				<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource}; style-src ${webview.cspSource}; font-src ${webview.cspSource}; script-src 'nonce-${findReplaceNonce}' 'nonce-${scriptNonce}';">

				<meta name="viewport" content="width=device-width, initial-scale=1.0">

				<link href="${styleResetUri}" rel="stylesheet" />
				<link href="${vsstyleUri}" rel="stylesheet" />
				<link href="${styleUri}" rel="stylesheet" />
        <link href="${codiconsUri}" rel="stylesheet" />

				<title>Immutable Regex</title>
			</head>
			<body>
				<main class="text-container"></main>
        <aside class="re-container"></aside>
        <script type="module" nonce="${findReplaceNonce}" src="${findReplaceScriptUri}"></script>
				<script type="module" nonce="${scriptNonce}" src="${scriptUri}"></script>
			</body>
			</html>`
  }
}


