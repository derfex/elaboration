// # External modules
import { inject, Service } from '@angular/core'
import type { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

// # Internal modules
import { PSProductsHTTPService } from '~be/ps-products/ps-products-http.service'
import type { PSProduct } from '~entities/ps-products/ps-products.type'
import { PSProductsGeneratorService } from '~integrator/data-access/generators/ps-products/ps-products-generator.service'
import type { PSProductTableItem } from '~ui/ps-products/ps-products.type'

@Service()
export class PSProductsMediatorService {
  // region ## Properties
  // region ### Injected
  readonly psProductsGeneratorService = inject(PSProductsGeneratorService)
  readonly psProductsHTTPService = inject(PSProductsHTTPService)
  // endregion ### Injected

  // TODO: Create a possibility to change `#preferHTTPService`.
  #preferHTTPService = true
  // endregion ## Properties

  // region ## Public API
  public readList(): Observable<readonly PSProductTableItem[]> {
    if (this.#preferHTTPService) {
      return this.#readListFromHTTPService()
    }
    return this.#readListFromGeneratorService()
  }
  // endregion ## Public API

  // region ## Methods
  #convertProductToTableItem(product: PSProduct): PSProductTableItem {
    return product
  }

  #readListFromGeneratorService(): Observable<readonly PSProductTableItem[]> {
    return this.psProductsGeneratorService
      .readList()
      .pipe(
        map((products: readonly PSProduct[]): readonly PSProductTableItem[] =>
          products.map(this.#convertProductToTableItem),
        ),
      )
  }

  #readListFromHTTPService(): Observable<readonly PSProductTableItem[]> {
    return this.psProductsHTTPService
      .readList()
      .pipe(
        map((products: readonly PSProduct[]): readonly PSProductTableItem[] =>
          products.map(this.#convertProductToTableItem),
        ),
      )
  }
  // endregion ## Methods
}
