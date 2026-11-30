import { TestBed } from '@angular/core/testing'

import { PSProductsForBEService } from './ps-products-for-be.service'

describe('PSProductsForBEService', (): void => {
  beforeEach((): TestBed => TestBed.configureTestingModule({}))

  it('should be created', (): void => {
    const service = TestBed.inject(PSProductsForBEService)
    expect(service).toBeTruthy()
  })
})
