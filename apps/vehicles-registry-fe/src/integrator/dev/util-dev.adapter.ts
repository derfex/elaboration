import { assertDefined as devAssertDefined } from './dev-error.utility'
import { devPrefix } from './dev.utility'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  const message = generateDevMessageFunction(errorPrefix, errorDefaultMessage)(errorMessage)
  return devAssertDefined<Type>(value, message)
}

const errorDefaultMessage = 'Unspecified error.'
const errorPrefix = `${devPrefix}
`

function generateDevMessageFunction(prefix: string, defaultMessage: string): (message: string) => string {
  return (message: string): string => prefix + (message || defaultMessage)
}
