import * as vscode from 'vscode'

type RegexContainer = {
  find: RegExp
  replace: string
  display: string
  active: boolean
}

export class ImmutableTextDocument {
  private _onDidChange: vscode.EventEmitter<vscode.Uri>
  readonly onDidChange: vscode.Event<vscode.Uri>

  baseDocument: vscode.TextDocument
  uri: vscode.Uri

  regexArray: Array<RegexContainer> = []
  content: string = ''

  disposables: Array<vscode.Disposable> = []

  constructor (doc: vscode.TextDocument, uri: vscode.Uri) {
    this.baseDocument = doc
    this.content = doc.getText()
    this.uri = uri
    this._onDidChange = new vscode.EventEmitter()
    this.onDidChange = this._onDidChange.event

    this.disposables.push(vscode.workspace.onDidChangeTextDocument(e => {
      if (e.document.uri.toString() === this.baseDocument.uri.toString()) this.applyRegex()
    }))

    this.disposables.push(vscode.workspace.onDidCloseTextDocument((doc: vscode.TextDocument) => {
      if (doc === this.baseDocument) this.dispose()
    }))
  }

  update() {
    this._onDidChange.fire(this.uri)
  }

  applyRegex() {
    let text = this.baseDocument.getText()
    this.regexArray.forEach((container: RegexContainer) => {
      text = text.replaceAll(container.find, container.replace)
    })
    this.content = text
    this.update()
  }

  getText(): string {
    this.applyRegex()
    return this.content
  }

  dispose() {
    console.log('dispose')
    this.disposables.forEach((disposable: vscode.Disposable) => {
      disposable.dispose()
    })
  }
}


