import { assertDefined as devAssertDefined } from './dev-error.utility'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  return devAssertDefined<Type>(value, errorMessage)
}
