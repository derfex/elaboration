export function assertDefined<Type>(value: Type | undefined, message: string): asserts value is Type {
  if (value !== undefined) return
  throw new Error(message)
}
