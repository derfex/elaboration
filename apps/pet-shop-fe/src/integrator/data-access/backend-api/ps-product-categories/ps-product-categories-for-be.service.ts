// # External modules
import { inject, Service } from '@angular/core'
import type { Observable } from 'rxjs'

// # Internal modules
import { backendAPI } from '~be/backend-api.const'
import { BackendAPIService } from '~be/backend-api/backend-api.service'
import type { PSProductCategoryForBE } from '~be/ps-product-categories/ps-product-categories-for-be.type'
import type { PSProductCategory } from '~entities/ps-product-categories/ps-product-categories.type'

@Service()
export class PSProductCategoriesForBEService {
  // region ## Properties
  // region ### Injected
  readonly #backendAPIService = inject(BackendAPIService)
  // endregion ### Injected
  // endregion ## Properties

  // region ## Public API
  public readList(): Observable<readonly PSProductCategory[]> {
    return this.#backendAPIService.get<readonly PSProductCategoryForBE[]>(backendAPI.categories.readList)
  }
  // endregion ## Public API
}
