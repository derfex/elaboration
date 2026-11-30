import { TestBed } from '@angular/core/testing'

import { PSProductsGeneratorService } from './ps-products-generator.service'

describe('PSProductsGeneratorService', (): void => {
  beforeEach((): TestBed => TestBed.configureTestingModule({}))

  it('should be created', (): void => {
    const service = TestBed.inject(PSProductsGeneratorService)
    expect(service).toBeTruthy()
  })
})
