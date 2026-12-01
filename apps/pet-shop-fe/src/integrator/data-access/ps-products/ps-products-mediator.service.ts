// # External modules
import { injectAsync, type ProviderToken, Service } from '@angular/core'
import { from, type Observable, switchMap } from 'rxjs'
import { map } from 'rxjs/operators'

// # Internal modules
import { PSProductsForBEService } from '~be/ps-products/ps-products-for-be.service'
import type { PSProduct } from '~entities/ps-products/ps-products.type'
import { PSProductsGeneratorService } from '~integrator/data-access/generators/ps-products/ps-products-generator.service'
import type { PSProductsServiceReadList } from '~integrator/data-access/ps-products/products-service.type'
import type { PSProductTableItem } from '~ui/ps-products/ps-products.type'

@Service()
export class PSProductsMediatorService {
  // region ## Properties
  // region ### Configuration
  // TODO: Create a possibility to change `#preferForBEService`.
  readonly #preferForBEService = true
  // endregion ### Configuration
  // region ### Injected
  readonly #psProductsServiceObservable = this.#injectAsyncPSProductsServiceAsObservable(this.#preferForBEService)
  // endregion ### Injected
  // endregion ## Properties

  // region ## Public API
  public readList(): Observable<readonly PSProductTableItem[]> {
    return this.#readListViaInjectedAsyncService()
  }
  // endregion ## Public API

  // region ## Methods
  #convertProductToTableItem(product: PSProduct): PSProductTableItem {
    return product
  }

  #injectAsyncPSProductsServiceAsObservable(preferForBEService: boolean): Observable<PSProductsServiceReadList> {
    const psProductsServiceFunctionWithPromise = injectAsync<PSProductsServiceReadList>(
      (): Promise<ProviderToken<PSProductsServiceReadList>> => {
        if (preferForBEService) {
          return import('~be/ps-products/ps-products-for-be.service').then(
            (m): typeof PSProductsForBEService => m.PSProductsForBEService,
          )
        }
        return import('~integrator/data-access/generators/ps-products/ps-products-generator.service').then(
          (m): typeof PSProductsGeneratorService => m.PSProductsGeneratorService,
        )
      },
    )
    return from<Promise<PSProductsServiceReadList>>(psProductsServiceFunctionWithPromise())
  }

  #readListViaInjectedAsyncService(): Observable<readonly PSProductTableItem[]> {
    return this.#psProductsServiceObservable.pipe(switchMap(this.#readListFromService.bind(this)))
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
  // endregion ## Methods
}
