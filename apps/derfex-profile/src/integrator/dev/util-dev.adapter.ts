import { assertDefined as devAssertDefined, generateDevMessageFunction } from '|@elaboration/dev'

export { relax, relaxParameters } from '|@elaboration/dev'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  const message = generateDevMessageFunction(errorPrefix, errorDefaultMessage)(errorMessage)
  return devAssertDefined<Type>(value, message)
}

const errorDefaultMessage = 'Unspecified error.'
const errorPrefix = `[Elaboration dev]
`
