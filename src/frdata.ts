import * as vscode from 'vscode'
import { RegexContainer, RegexDisplayContainer } from './types'

export class FindReplaceData {
  private _regexArray: Array<RegexContainer> = [{find: 'a', replace: 'aa', active: true}, {find: 'b', replace: 'bb', active: true}, {find: 'c', replace: 'cc', active: true}, {find: 'd', replace: 'dd', active: true}, {find: 'e', replace: 'ee', active: true}, {find: 'f', replace: 'ff', active: true}]
  private _originalText: string = ''

  constructor(private readonly document: vscode.TextDocument) {
    this._originalText = document.getText()
  }

  addRegex(re: RegexContainer, idx: number): void {
    this._regexArray.splice(idx, 0, re)
  }

  removeRegex(idx: number): void {
    this._regexArray.splice(idx, 1)
  }

  getText(): string {
    let text = this._originalText
    /*this._regexArray.forEach((re: RegexContainer) => {
      text = text.replaceAll(re.find, re.replace)
    })*/
    return text
  }

  getData(): Array<RegexDisplayContainer> {
    return this._regexArray.map((re: RegexContainer): RegexDisplayContainer => {
      return {
        find: typeof re.find == 'string' ? re.find : re.find.toString(),
        replace: re.replace, 
        active: re.active
      }
    })
  }
}