const showErrors = true
const showInfo = true

export function log() {
  if (showInfo) console.log.apply(null, arguments)
}

export function logErr() {
  if (showErrors) console.log.apply(null, arguments)
}