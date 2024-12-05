import { UUID } from "crypto"
import { isUUID } from './util'

export class RegexContainer {
  find: RegExp | string = ''
  replace: string = ''
  active: boolean = true
  uuid?: UUID
  matchCase: boolean = false
  matchWord: boolean = false
  useRegex: boolean = false
  preserveCase: boolean = false
  findInSelection: boolean = false

  constructor(
    find: string,
    replace: string,
    active: boolean = true,
    uuid: UUID | string | undefined = undefined,
    matchCase: boolean = false,
    matchWord: boolean = false,
    useRegex: boolean = false,
    preserveCase: boolean = false,
    findInSelection: boolean = false
  ) {
    this.uuid = uuid && isUUID(uuid) ? <UUID>uuid : crypto.randomUUID()
    
    this.find = find
    this.replace = replace
    this.active = active
    
    this.matchCase = matchCase
    this.matchWord = matchWord
    this.useRegex = useRegex
    this.preserveCase = preserveCase
    this.findInSelection = findInSelection
  }
}

export type DisplayData = {
  text: string
  reArr: Array<RegexContainer>
}