/*import * as vscode from 'vscode';
import { RegexContainer } from './types';

export class FindReplace {
  private _regexArray: Array<RegexContainer> = []

  constructor(private readonly document: vscode.TextDocument) {}

  addRegex(re: RegexContainer, idx: number): void {
    this._regexArray.splice(idx, 0, re)
  }

  removeRegex(idx: number): void {
    this._regexArray.splice(idx, 1)
  }

  getText(): string {
    let text = this.document.getText()
    this._regexArray.forEach((re: RegexContainer) => {
      text = text.replaceAll(re.find, re.replace)
    })
    return text
  }
}*/