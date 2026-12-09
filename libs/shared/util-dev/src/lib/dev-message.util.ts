// TODO: Reorganize.
//  Transform `newDevError(1)` to `generateDevMessageFunction(2)`.
/*

export function assertDefined<Type>(value: Type | undefined, message: string): asserts value is Type {
  if (value !== undefined) return
  throw newDevError(message)
}

const devErrorPrefix = `${devPrefix}
`
const defaultMessage = 'Unspecified error.'

export function newDevError(message: string): Error {
*/
function newDevError(devErrorPrefix: string, message: string, defaultMessage: string): Error {
  return new Error(devErrorPrefix + (message || defaultMessage))
}

export function generateDevMessageFunction(prefix: string, defaultMessage: string): (message: string) => string {
  return (message: string): string => newDevError(prefix, message, defaultMessage).message
}
