import { UUID } from "crypto"

export type RegexContainer = {
  find: RegExp | string
  replace: string
  active: boolean
  uuid?: UUID
}

export type RegexDisplayContainer = {
  find: string
  replace: string
  active: boolean
}