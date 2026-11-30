// # External modules
import { Service } from '@angular/core'
import { type Observable, of } from 'rxjs'

// # Internal modules
import type { PSProduct } from '~entities/ps-products/ps-products.type'
import { psProducts } from '~integrator/data-access/generators/storages/pet-shop.data'
import type { PSProductsServiceReadList } from '~integrator/data-access/ps-products/products-service.type'

@Service()
export class PSProductsGeneratorService implements PSProductsServiceReadList {
  readonly #observable: Observable<readonly PSProduct[]> = of(psProducts)

  public readList(): Observable<readonly PSProduct[]> {
    return this.#observable
  }
}
