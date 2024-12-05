import { FindReplace, AddBefore } from './components/findreplace.js'
import { log, logErr } from './util/logging.js'

// @ts-check
(function () {

  // @ts-ignore
  const vscode = acquireVsCodeApi()

  const textContainer = /** @type {HTMLElement} */ (document.querySelector('.text-content > span'))
  const reContainer = /** @type {HTMLElement} */ (document.querySelector('.fr-content'))

  function updateRegex(/** @type {Array<RegexContainer>} */reArr) {
    log("update regex", reArr)
    reContainer.innerHTML = ''
    reArr.forEach((re, /** @type {number} */ ) => {
      const newRegex = new FindReplace(vscode.postMessage, re.uuid, re.find, re.replace, re.active)
      newRegex.render(reContainer)
    })
  }

  function updateText(/** @type {string} */ text) {
    log("update text", text.length <= 100 ? text : text.slice(0, 100) + '...')
    textContainer.innerText = text
  }

  /*function onFindReplaceInput(element, event) {
    log(element, event)
  }

  function onSeparatorClick(element, event) {
    vscode.
  }*/


  // Handle messages sent from the extension to the webview
  window.addEventListener('message', event => {
    log("received message in main.js", event)
    const message = event.data
    switch (message.type) {
      case 'updateWebview':
        let state = vscode.getState() || {}

        if (message.reArr) {
          updateRegex(message.reArr)
          state = {...state, reArr: message.reArr}
        }

        if (message.text) {
          updateText(message.text)
          state = {...state, text: message.text}
        }
        
        vscode.setState(state)
        break

      default:
        logErr('invalid message type?', message.type, message)
        break
    }
  })

  // Persist state when panel is closed
  const state = vscode.getState()
  if (state.text) updateText(state.text)
  if (state.reArr) updateRegex(state.reArr)
}())