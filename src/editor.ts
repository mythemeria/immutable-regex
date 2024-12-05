import * as vscode from 'vscode'
import { getNonce } from './util'
import { FindReplaceData } from './frdata'

export class RegexEditor implements vscode.CustomTextEditorProvider {
  constructor (private readonly context: vscode.ExtensionContext) {}

  public async resolveCustomTextEditor(document: vscode.TextDocument, panel: vscode.WebviewPanel, _token: vscode.CancellationToken): Promise<void> {
    let regexData: FindReplaceData = new FindReplaceData(document)
    
    panel.webview.options = { enableScripts: true }
    panel.webview.html = this.getWebviewHTML(panel.webview)

    function updateWebview() {
      const msg = {...regexData.getDisplay(), type: 'updateWebview'}
      console.log(msg)
      panel.webview.postMessage(msg)
    }

    const changeDocumentSubscription = vscode.workspace.onDidChangeTextDocument(e => {
      if (e.document.uri.toString() != document.uri.toString()) return
      console.log('doc text changed')
      updateWebview()
    })

    panel.onDidDispose(() => changeDocumentSubscription.dispose())

    panel.webview.onDidReceiveMessage(e => {
      console.log(5)
      switch (e.type) {
        case 'newRegex':
          regexData.addRegex(e.re, e.idx)
          updateWebview()
          break
        case 'removeRegex':
          regexData.removeRegex(e.idx)
          updateWebview()
          break
        case 'applyRegex':
          break
        case 'updateModel':
          //console.log(e, e.data)
          break
        case 'codiconClick':
          regexData.onClick(e.uuid ? e.uuid : undefined, e.button ? e.button : undefined)
          updateWebview()
          //{type: 'codiconClick', uuid: this.uuid, button: e.classList[1]}
          break
      }
    })

    updateWebview()
  }

  getWebviewHTML(webview: vscode.Webview): string {
    const findReplaceScriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'components', 'findreplace.js'))
    const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'main.js'))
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
				<main class="text-column">
          <div class="text-content"><span></span></div>
        </main>
        <aside class="fr-column">
          <div class="fr-content"></div>
        </aside>
        <script type="module" nonce="${findReplaceNonce}" src="${findReplaceScriptUri}"></script>
				<script type="module" nonce="${scriptNonce}" src="${scriptUri}"></script>
			</body>
			</html>`
  }
}


