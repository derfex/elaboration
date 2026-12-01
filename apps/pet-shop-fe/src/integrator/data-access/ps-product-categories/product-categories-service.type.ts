// # External modules
import type { Observable } from 'rxjs'

// # Internal modules
import type { PSProductCategory } from '~entities/ps-product-categories/ps-product-categories.type'

export interface PSProductCategoriesServiceReadList {
  readList(): Observable<readonly PSProductCategory[]>
}
