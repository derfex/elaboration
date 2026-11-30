import { TestBed } from '@angular/core/testing'

import { BackendAPIService } from './backend-api.service'

describe('BackendAPIService', (): void => {
  beforeEach((): TestBed => TestBed.configureTestingModule({}))

  it('should be created', (): void => {
    const service = TestBed.inject(BackendAPIService)
    expect(service).toBeTruthy()
  })
})
