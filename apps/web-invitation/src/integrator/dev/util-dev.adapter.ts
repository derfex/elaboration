import { assertDefined as devAssertDefined } from '~integrator/dev/dev-error.util'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  const message = errorPrefix + (errorMessage || errorDefaultMessage)
  return devAssertDefined<Type>(value, message)
}

const errorDefaultMessage = 'Unspecified error.'
const errorPrefix = `[Elaboration dev]
`
