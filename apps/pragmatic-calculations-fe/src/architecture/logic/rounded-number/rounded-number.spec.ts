import { describe, expect, it } from 'vitest'
import { calculateRoundedNumberParts } from './rounded-number'

describe('calculateRoundedNumberParts', (): void => {
  it.each(tests)(
    "should return for numbers `%d`, `%d`, `%d` `essential='%s'` and `minor='%s'`",
    (number, afterPointEssentialCount, afterPointMinorCount, expectedEssential, expectedMinor): void => {
      expect(check(number, afterPointEssentialCount, afterPointMinorCount, expectedEssential, expectedMinor)).toBe(true)
    },
  )
})

function check(
  number: number,
  afterPointEssentialCount: number,
  afterPointMinorCount: number,
  expectedEssential: string,
  expectedMinor: string,
): boolean {
  const result = calculateRoundedNumberParts(number, afterPointEssentialCount, afterPointMinorCount)
  return result.essential === expectedEssential && result.minor === expectedMinor
}

const tests = [
  [0, 2, 4, '0.00', '0000'],
  [0.1, 2, 4, '0.10', '0000'],
  [-0.1, 2, 4, '–0.10', '0000'],
  [0.01, 2, 4, '0.01', '0000'],
  [-0.01, 2, 4, '–0.01', '0000'],
  [0.001, 2, 4, '0.00', '1000'],
  [-0.001, 2, 4, '–0.00', '1000'],
  [10, 2, 4, '10.00', '0000'],
  [-10, 2, 4, '–10.00', '0000'],
  // 10 / 101
  [0.09900990099009901, 2, 4, '0.09', '9010'],
  [365, 0, 0, '365', ''],
] as const
