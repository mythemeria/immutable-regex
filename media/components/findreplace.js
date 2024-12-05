import { log, logErr } from '../util/logging.js'

export class FindReplace {
  constructor (
    postMessage,
    /** @type {string} */ uuid,
    /** @type {string} */ find='',
    /** @type {string} */ replace='',
    /** @type {boolean} */ active=true
  ) {
    this.uuid = uuid
    this.find = find
    this.replace = replace
    this.active = active
    
    this.addSeparator(postMessage)

    this.element = document.createElement('div')
    this.element.innerHTML = `
<div class="fr-container">
  <div class="fr-find fr-input">
    <input type="text" placeholder="Find" value="${find}"></input>
    <div class="fr-controls">
      <input class="codicon codicon-case-sensitive" type="checkbox"></input>
      <input class="codicon codicon-whole-word" type="checkbox"></input>
      <input class="codicon codicon-regex" type="checkbox"></input>
    </div>
  </div>
  
  <div class="fr-find fr-actions">
    <div class="fr-result-count"><span>Result&nbsp;count</span></div>
    <input class="codicon codicon-close" type="checkbox"></input>
  </div>
  
  <div class="fr-replace fr-input">
    <input type="text" placeholder="Replace" value="${replace}"></input>
    <div class="fr-controls">
      <input class="codicon codicon-preserve-case" type="checkbox"></input>
    </div>
  </div>
  
  <div class="fr-replace fr-actions">
    <input class="codicon codicon-replace" type="checkbox"></input>
    <input class="codicon codicon-replace-all" type="checkbox"></input>
  </div>
</div>
`
  this.element.classList = "fr-toggle"
  this.element.querySelectorAll('.codicon').forEach(e => {
    e.addEventListener('click', () => {
      log("codicon clicked!", e, this.uuid)
      postMessage({type: 'codiconClick', uuid: this.uuid, button: e.classList[1]})
    })
  })

  this.findInput = this.element.querySelector('.fr-find > input')
  this.findInput = this.element.querySelector('.fr-replace > input')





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
