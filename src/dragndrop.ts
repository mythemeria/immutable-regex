import * as vscode from 'vscode';

export class DragndropProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = 'ifar.dragndropView';
	private _view?: vscode.WebviewView;

  constructor (uri: vscode.Uri) {

  }


  resolveWebviewView(webviewView: vscode.WebviewView, context: vscode.WebviewViewResolveContext, token: vscode.CancellationToken): Thenable<void> | void {
    throw new Error('Method not implemented.');
  }


}