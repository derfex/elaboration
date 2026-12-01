import { TestBed } from '@angular/core/testing'

import { PSProductCategoriesForBEService } from './ps-product-categories-for-be.service'

describe('PSProductCategoriesForBEService', (): void => {
  beforeEach((): TestBed => TestBed.configureTestingModule({}))

  it('should be created', (): void => {
    const service = TestBed.inject(PSProductCategoriesForBEService)
    expect(service).toBeTruthy()
  })
})
