import * as vscode from 'vscode'
import { DisplayData, RegexContainer } from './types'
import { isUUID } from './util'

export class FindReplaceData {
  private _regexArray: Array<RegexContainer> = [new RegexContainer('a', '4'), new RegexContainer('b', '8'), new RegexContainer('o', '0'), new RegexContainer('t', '7'), new RegexContainer('s', '5')]
  private _originalText: string = ''
  private _displayText: string = ''

  private _boolMap = new Map<string, Function>([
    ['codicon-case-sensitive', (c: RegexContainer) => c.matchCase = !c.matchCase],
    ['codicon-whole-word', (c: RegexContainer) => c.matchWord = !c.matchWord],
    ['codicon-regex', (c: RegexContainer) => c.useRegex = !c.useRegex],
    ['codicon-preserve-case', (c: RegexContainer) => c.preserveCase = !c.preserveCase],
  ])

  constructor(private readonly document: vscode.TextDocument) {
    this._originalText = document.getText()
    this.updateText()
  }

  addRegex(re: RegexContainer, idx: number): void {
    this._regexArray.splice(idx, 0, re)
    this.updateText()
  }

  removeRegex(idx: number): void {
    this._regexArray.splice(idx, 1)
    this.updateText()
  }

  updateText() {
    let text = this._originalText
    this._regexArray.forEach((re: RegexContainer) => {
      text = text.replaceAll(re.find, re.replace)
    })
    this._displayText = text
  }

  onClick(uuid: any, button: any) {
    console.log(this._regexArray[0], uuid)
    if (!isUUID(uuid)) return
    const idx = this._regexArray.findIndex((re: RegexContainer) => re.uuid == uuid)
    if (idx == -1 || button == undefined) return

    switch (button) {
      case 'codicon-close':
        this.removeRegex(idx)
        break
      case 'codicon-replace':
        break
      case 'codicon-replace-all':
        break
      default:
        const func = this._boolMap.get(button)
        if (func != undefined) func(this._regexArray[idx])
        break
    }
  }

  getDisplay(): DisplayData {
    return {text: this._displayText, reArr: this._regexArray}
  }
}