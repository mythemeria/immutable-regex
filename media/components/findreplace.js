import { log, logErr } from '../util/logging.js'

export class FindReplace {
  constructor (
    postMessage,
    /** @type {RegexContainer} */ data
///** @type {string} */ uuid,
  //  /** @type {string} */ find='',
    ///** @type {string} */ replace='',
    ///** @type {boolean} */ active=true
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
    <input type="text" placeholder="Find" value=""></input>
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
    <input type="text" placeholder="Replace" value=""></input>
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
  this.replaceInput = this.element.querySelector('.fr-replace > input')
  } 

  addSeparator(postMessage) {
    this.addAfter = document.createElement('div')
    this.addAfter.className = 'fr-add-after'
    this.addAfter.id = `fr-add-after-${this.uuid}`

    this.addAfter.addEventListener('click', postMessage({type: 'newRegex', uuid: this.uuid}))
  }

  render(parent) {
    parent.appendChild(this.element)
    parent.appendChild(this.addAfter)
  }
}

export class AddBefore {
  constructor (postMessage) {
    this.element = document.createElement('button')
    this.element.innerText = 'add regex'
    this.element.className = 're-new'
    this.element.addEventListener('click', postMessage({type: 'newRegex'}))
  }

  render(parent) {
    parent.appendChild(this.element)
  }
}
