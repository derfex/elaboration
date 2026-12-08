import { assertDefined as devAssertDefined } from '|@elaboration/dev'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  const message = errorPrefix + (errorMessage || errorDefaultMessage)
  return devAssertDefined<Type>(value, message)
}

const errorDefaultMessage = 'Unspecified error.'
const errorPrefix = `[Elaboration dev]
`
