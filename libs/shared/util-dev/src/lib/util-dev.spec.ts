import { describe, expect, it } from 'vitest'
import { utilDev } from './util-dev'

describe('utilDev', (): void => {
  it('should work', (): void => {
    expect(utilDev()).toEqual('util-dev')
  })
})
