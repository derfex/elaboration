import { TestBed } from '@angular/core/testing'

import { PSProductCategoriesGeneratorService } from './ps-product-categories-generator.service'

describe('PSProductCategoriesGeneratorService', (): void => {
  beforeEach((): TestBed => TestBed.configureTestingModule({}))

  it('should be created', (): void => {
    const service = TestBed.inject(PSProductCategoriesGeneratorService)
    expect(service).toBeTruthy()
  })
})
