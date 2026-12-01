// # External modules
import { inject, Service } from '@angular/core'
import type { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

// # Internal modules
import { PSProductsForBEService } from '~be/ps-products/ps-products-for-be.service'
import type { PSProduct } from '~entities/ps-products/ps-products.type'
import { psProductsConfiguration } from '~integrator/data-access/data-access-configuration'
import { PSProductsGeneratorService } from '~integrator/data-access/generators/ps-products/ps-products-generator.service'
import type { PSProductsServiceReadList } from '~integrator/data-access/ps-products/products-service.type'
import type { PSProductTableItem } from '~ui/ps-products/ps-products.type'

@Service()
export class PSProductsMediatorService {
  // region ## Properties
  // region ### Configuration
  // TODO: Create a possibility to change `#preferForBEService`.
  readonly #preferForBEService = psProductsConfiguration.preferForBEService
  // endregion ### Configuration
  // region ### Injected
  readonly #psProductsForBEService = inject(PSProductsForBEService)
  readonly #psProductsGeneratorService = inject(PSProductsGeneratorService)
  // endregion ### Injected
  // endregion ## Properties

  // region ## Public API
  public readList(): Observable<readonly PSProductTableItem[]> {
    return this.#readListViaPreferredService()
  }
  // endregion ## Public API

  // region ## Methods
  #convertProductToTableItem(product: PSProduct): PSProductTableItem {
    return product
  }

  #readListFromForBEService(): Observable<readonly PSProductTableItem[]> {
    return this.#readListFromService(this.#psProductsForBEService)
  }

  #readListFromGeneratorService(): Observable<readonly PSProductTableItem[]> {
    return this.#readListFromService(this.#psProductsGeneratorService)
  }

  #readListFromService(service: PSProductsServiceReadList): Observable<readonly PSProductTableItem[]> {
    return service
      .readList()
      .pipe(
        map((products: readonly PSProduct[]): readonly PSProductTableItem[] =>
          products.map(this.#convertProductToTableItem),
        ),
      )
  }

  #readListViaPreferredService(): Observable<readonly PSProductTableItem[]> {
    if (this.#preferForBEService) {
      return this.#readListFromForBEService()
    }
    return this.#readListFromGeneratorService()
  }
  // endregion ## Methods
}
