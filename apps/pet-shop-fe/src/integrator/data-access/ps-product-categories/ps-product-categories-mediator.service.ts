// # External modules
import { inject, Service } from '@angular/core'
import type { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

// # Internal modules
import { PSProductCategoriesForBEService } from '~be/ps-product-categories/ps-product-categories-for-be.service'
import type { PSProductCategory } from '~entities/ps-product-categories/ps-product-categories.type'
import { psProductCategoriesConfiguration } from '~integrator/data-access/data-access-configuration'
import { PSProductCategoriesGeneratorService } from '~integrator/data-access/generators/ps-product-categories/ps-product-categories-generator.service'
import type { PSProductCategoriesServiceReadList } from '~integrator/data-access/ps-product-categories/product-categories-service.type'

@Service()
export class PSProductCategoriesMediatorService {
  // region ## Properties
  // region ### Configuration
  // TODO: Create a possibility to change `#preferForBEService`.
  readonly #preferForBEService = psProductCategoriesConfiguration.preferForBEService
  // endregion ### Configuration
  // region ### Injected
  readonly #psProductCategoriesForBEService = inject(PSProductCategoriesForBEService)
  readonly #psProductCategoriesGeneratorService = inject(PSProductCategoriesGeneratorService)
  // endregion ### Injected
  // endregion ## Properties

  // region ## Public API
  public readList(): Observable<readonly PSProductCategory[]> {
    return this.#readListViaPreferredService()
  }
  // endregion ## Public API

  // region ## Methods
  // TODO: Do we need an additional interface?
  #convertProductCategoryToTableItem(product: PSProductCategory): PSProductCategory {
    return product
  }

  #readListFromForBEService(): Observable<readonly PSProductCategory[]> {
    return this.#readListFromService(this.#psProductCategoriesForBEService)
  }

  #readListFromGeneratorService(): Observable<readonly PSProductCategory[]> {
    return this.#readListFromService(this.#psProductCategoriesGeneratorService)
  }

  #readListFromService(service: PSProductCategoriesServiceReadList): Observable<readonly PSProductCategory[]> {
    return service
      .readList()
      .pipe(
        map((products: readonly PSProductCategory[]): readonly PSProductCategory[] =>
          products.map(this.#convertProductCategoryToTableItem),
        ),
      )
  }

  #readListViaPreferredService(): Observable<readonly PSProductCategory[]> {
    if (this.#preferForBEService) {
      return this.#readListFromForBEService()
    }
    return this.#readListFromGeneratorService()
  }
  // endregion ## Methods
}
