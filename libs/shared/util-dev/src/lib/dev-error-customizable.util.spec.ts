import { describe, expect, it } from 'vitest'
import { DevErrorUtility } from './dev-error-customizable.util'

describe('dev error customizable utilities', (): void => {
  it('`generateMessage` should work', (): void => {
    const dev = new DevErrorUtility({ errorPrefix: 'A'})
    const message = dev.generateMessage('B')

    expect(message).toEqual('AB')
  })

  it('`newDevError` should work', (): void => {
    const dev = new DevErrorUtility()
    const message = 'Something went wrong'
    const error = dev.newDevError(message)

    expect(error).toBeInstanceOf(Error)
    expect(error.message).contain(message)
  })
})
