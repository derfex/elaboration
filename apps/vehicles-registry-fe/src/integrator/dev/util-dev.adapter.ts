import { assertDefined as devAssertDefined, DevErrorUtility } from '|@elaboration/dev'
import { devPrefix } from './dev.utility'

export function assertDefined<Type>(value: Type | undefined, errorMessage: string): asserts value is Type {
  const message = devErrorUtility.generateMessage(errorMessage)
  return devAssertDefined<Type>(value, message)
}

const errorPrefix = `${devPrefix}
`
const devErrorUtility = new DevErrorUtility({
  errorPrefix,
})
