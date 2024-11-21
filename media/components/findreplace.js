export class FindReplace {
  constructor (
    postMessage,
    /** @type {string} */find='',
    /** @type {string} */ replace='',
    /** @type {boolean} */ active=true
  ) {
    this.uuid = crypto.randomUUID()
    this.addSeparator(postMessage)

    this.element = document.createElement('div')
    this.element.innerHTML = `
  <div class="fr-container">

<div class="fr-find fr-input">
  <input type="text" placeholder="Find" value="${find}"></input>
  <div class="fr-controls">
    <div class="codicon codicon-case-sensitive" tabindex="0" role="checkbox"></div>
    <div class="codicon codicon-whole-word" tabindex="1" role="checkbox"></div>
    <div class="codicon codicon-regex" tabindex="2" role="checkbox"></div>
  </div>
</div>

<div class="fr-find fr-actions">
  <div class="fr-result-count"><span>Result&nbsp;count</span></div>
  <div class="codicon codicon-arrow-up" tabindex="0" role="checkbox"></div>
  <div class="codicon codicon-arrow-down" tabindex="1" role="checkbox"></div>
  <div class="codicon codicon-list-selection" tabindex="2" role="checkbox"></div>
  <div class="codicon codicon-close" tabindex="3" role="checkbox"></div>
</div>

<div class="fr-replace fr-input">
  <input type="text" placeholder="Replace" value="${replace}"></input>
  <div class="fr-controls">
    <div class="codicon codicon-preserve-case" tabindex="0" role="checkbox"></div>
  </div>
</div>

<div class="fr-replace fr-actions">
  <div class="codicon codicon-replace" tabindex="0" role="checkbox"></div>
  <div class="codicon codicon-replace-all" tabindex="1" role="checkbox"></div>
</div>
</div>
`
  this.element.classList = "fr-toggle"
    /*this.element.className = `re ${active ? 'active' : 'inactive'}`
    this.element.id = `re-${this.uuid}`

    for (const className of ['find', 'replace']) {
      const inputDiv = document.createElement('div')
      inputDiv.className = className
      inputDiv.id = `${className}-${this.uuid}`

      const inputElem = document.createElement('input')
      inputElem.className = `${className}-${this.uuid}-input`
      inputElem.type = 'text'
      inputElem.value = className === 'find' ? find : replace
      inputElem.placeholder = className === 'find' ? 'Find' : 'Replace'

      //inputElem.addEventListener('input', inputCallback)

      inputDiv.appendChild(inputElem)
      this.element.appendChild(inputDiv)
    }*/
  } 

  addSeparator(postMessage) {
    this.addAfter = document.createElement('div')
    this.addAfter.className = 'fr-add-after'
    this.addAfter.id = `fr-add-after-${this.uuid}`

    //const blankRe = {type}
    //this.addAfter.addEventListener('click', postMessage({type: 'newRegex', re:}))
  }

  render(parent) {
    parent.appendChild(this.element)
    parent.appendChild(this.addAfter)
  }
}

export class AddBefore {
  constructor (clickCallback) {
    this.element = document.createElement('button')
    this.element.innerText = 'add regex'
    this.element.className = 're-new'
    this.element.addEventListener('click', clickCallback)
  }

  render(parent) {
    parent.appendChild(this.element)
  }
}
