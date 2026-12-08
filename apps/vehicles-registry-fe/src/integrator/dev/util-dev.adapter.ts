import { assertDefined as devAssertDefined } from '|@elaboration/dev'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  return devAssertDefined<Type>(value, errorMessage)
}
