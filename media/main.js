import { FindReplace, AddBefore } from './components/findreplace.js'

// @ts-check
(function () {

  // @ts-ignore
  const vscode = acquireVsCodeApi()

  const textContainer = /** @type {HTMLElement} */ (document.querySelector('.text-container'))
  const reContainer = /** @type {HTMLElement} */ (document.querySelector('.re-container'))

  function updateText(/** @type {string} */ text) {
    textContainer.innerHTML = ''
    const textElement = document.createElement('div')
    textElement.className = 'text'
    textContainer.appendChild(textElement)
    const textContent = document.createElement('span')
    textContent.innerText = text
    textElement.appendChild(textContent)
  }

  /*function onFindReplaceInput(element, event) {
    console.log(element, event)
  }

  function onSeparatorClick(element, event) {
    vscode.
  }*/

  function updateRegex(/** @type {Array<RegexDisplayContainer>} */ data) {
    reContainer.innerHTML = ''
    data.forEach((re, /** @type {number} */ ) => {
      const newRegex = new FindReplace(vscode.postMessage, re.find, re.replace, re.active)
      newRegex.render(reContainer)
    })
    //const addAfter = new AddAfter()
    //addAfter.render(reContainer)
  }

  // Handle messages sent from the extension to the webview
  window.addEventListener('message', event => {
    console.log("message!", event)
    const message = event.data
    switch (message.type) {
      case 'updateText':
        const text = message.text
        updateText(text)
        vscode.setState({...state, text: text})
        break
      case 'updateRegex':
        const data = message.data
        updateRegex(data)
        vscode.setState({...state, data: data})
        break
    }
  })

  // Persist state when panel is closed
  const state = vscode.getState()
  if (state.text) updateText(state.text)
  if (state.data) updateRegex(state.data)

}())