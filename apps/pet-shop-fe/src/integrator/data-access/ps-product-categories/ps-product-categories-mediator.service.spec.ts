import { TestBed } from '@angular/core/testing'

import { PSProductCategoriesMediatorService } from './ps-product-categories-mediator.service'

describe('PSProductCategoriesMediatorService', (): void => {
  let service: PSProductCategoriesMediatorService

  beforeEach((): void => {
    TestBed.configureTestingModule({})
    service = TestBed.inject(PSProductCategoriesMediatorService)
  })

  it('should be created', (): void => {
    expect(service).toBeTruthy()
  })
})
