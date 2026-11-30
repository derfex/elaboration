// # External modules
import { Service } from '@angular/core'
import { type Observable, of } from 'rxjs'

// # Internal modules
import type { PSProductCategory } from '~entities/ps-product-categories/ps-product-categories.type'
import { psProductCategories } from '~integrator/data-access/generators/storages/pet-shop.data'
import type { PSProductCategoriesServiceReadList } from '~integrator/data-access/ps-product-categories/product-categories-service.type'

@Service()
export class PSProductCategoriesGeneratorService implements PSProductCategoriesServiceReadList {
  readonly #observable: Observable<readonly PSProductCategory[]> = of(psProductCategories)

  public readList(): Observable<readonly PSProductCategory[]> {
    return this.#observable
  }
}
