import { devUtilityErrorDefaultMessage, devUtilityErrorPrefix } from './configuration'

export function assertDefined<Type>(value: Type | undefined, message: string): asserts value is Type {
  if (value !== undefined) return
  throw newDevError(message)
}

const defaultMessage = devUtilityErrorDefaultMessage
const devErrorPrefix = `${devUtilityErrorPrefix}
`

export function newDevError(message: string): Error {
  return new Error(devErrorPrefix + (message || defaultMessage))
}
