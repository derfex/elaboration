/* TODO: Use
import { assertDefined as devAssertDefined, generateDevMessageFunction } from '|@elaboration/dev'
*/

export { relax } from '|@elaboration/dev'

export function assertDefined<Type>(value: Type | undefined, message: string): asserts value is Type {
  if (value !== undefined) return
  throw newDevError(message)
}

const devErrorPrefix = `[Elaboration dev]
`
const defaultMessage = 'Unspecified error.'

export function newDevError(message: string): Error {
  return new Error(devErrorPrefix + (message || defaultMessage))
}
