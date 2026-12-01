// # External modules
import { inject, Service } from '@angular/core'
import type { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

// # Internal modules
import { backendAPI } from '~be/backend-api.const'
import { BackendAPIService } from '~be/backend-api/backend-api.service'
import type { PSProductForBE } from '~be/ps-products/ps-products-for-be.type'
import type { PSProduct } from '~entities/ps-products/ps-products.type'
import type { PSProductsServiceReadList } from '~integrator/data-access/ps-products/products-service.type'

@Service()
export class PSProductsForBEService implements PSProductsServiceReadList {
  // region ## Properties
  // region ### Injected
  readonly #backendAPIService = inject(BackendAPIService)
  // endregion ### Injected
  // endregion ## Properties

  // region ## Public API
  public readList(): Observable<readonly PSProduct[]> {
    return this.#backendAPIService
      .get<readonly PSProductForBE[]>(backendAPI.products.readList)
      .pipe(map((products: readonly PSProductForBE[]): readonly PSProduct[] => products.map(convertProduct)))
  }
  // endregion ## Public API
}

// # Definitions
function convertProduct({ id, name, parent, price }: PSProductForBE): PSProduct {
  return {
    category: {
      id: parent.id,
      name: parent.name,
    },
    id,
    name,
    price,
  }
}
