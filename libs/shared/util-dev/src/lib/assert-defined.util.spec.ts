import { describe, expect, it } from 'vitest'
import { assertDefined } from './assert-defined.util'

describe('`assertDefined` utilities', (): void => {
  it('`assertDefined` should not throw an error if `value` argument is not `undefined`', (): void => {
    const actual = assertDefined<42>(42, '')

    expect(actual).toBeUndefined()
    expect((): void => actual).not.toThrow()
  })

  it('`assertDefined` should throw an error if `value` argument is `undefined`', (): void => {
    expect((): void => assertDefined<42>(undefined, '')).toThrow()
  })
})
