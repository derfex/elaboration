import { assertDefined as devAssertDefined, DevErrorUtility } from '|@elaboration/dev'

export { relax } from '|@elaboration/dev'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  const message = devErrorUtility.generateMessage(errorMessage)
  return devAssertDefined<Type>(value, message)
}

const devErrorPrefix = `[Elaboration dev]
`
const devErrorUtility = new DevErrorUtility({
  errorPrefix: devErrorPrefix,
})
