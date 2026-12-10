import { devUtilityErrorDefaultMessage, devUtilityErrorPrefix } from './configuration'
import { generateDevMessageFunction } from './dev-message.util'

export class DevErrorUtility {
  readonly #errorDefaultMessage: string
  readonly #errorPrefix: string
  readonly #generateMessageFunction: (message: string) => string

  constructor(options?: DevErrorUtilityOptions) {
    ;[this.#errorPrefix, this.#errorDefaultMessage] = this.#calculateProperties(options)
    this.#generateMessageFunction = generateDevMessageFunction(this.#errorPrefix, this.#errorDefaultMessage)
  }

  public generateMessage(message: string): string {
    return this.#generateMessageFunction(message)
  }

  public newDevError(message: string): Error {
    return new Error(this.#generateMessageFunction(message))
  }

  #calculateOptions(options?: DevErrorUtilityOptions): DevErrorUtilityCalculatedOptions {
    let errorDefaultMessage = devUtilityErrorDefaultMessage
    let errorPrefix = devUtilityErrorPrefix
    let errorPrefixWithNewLine = true
    if (options) {
      if (options.errorDefaultMessage !== undefined) {
        errorDefaultMessage = options.errorDefaultMessage
      }
      if (options.errorPrefix !== undefined) {
        errorPrefix = options.errorPrefix
        errorPrefixWithNewLine = options.errorPrefixWithNewLine ?? false
      }
      if (options.errorPrefixWithNewLine !== undefined) {
        errorPrefixWithNewLine = options.errorPrefixWithNewLine
      }
    }
    return {
      errorDefaultMessage,
      errorPrefix,
      errorPrefixWithNewLine,
    }
  }

  #calculateProperties(options?: DevErrorUtilityOptions): readonly [string, string] {
    const { errorDefaultMessage, errorPrefix, errorPrefixWithNewLine } = this.#calculateOptions(options)
    const optionalLine = errorPrefixWithNewLine ? line : ''
    return [`${errorPrefix}${optionalLine}`, errorDefaultMessage]
  }
}

export interface DevErrorUtilityOptions {
  readonly errorDefaultMessage?: string
  readonly errorPrefix?: string
  readonly errorPrefixWithNewLine?: boolean
}

type DevErrorUtilityCalculatedOptions = Required<DevErrorUtilityOptions>
const line = `
`
