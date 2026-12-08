import { describe, expect, it } from 'vitest'
import { generateDevMessageFunction } from './dev-message.util'

describe('dev message utilities', (): void => {
  it('`generateDevMessageFunction` should work', (): void => {
    const generateMessage = generateDevMessageFunction('A', 'B')

    expect(generateMessage('')).toBe('AB')
    expect(generateMessage('C')).toBe('AC')
  })
})
