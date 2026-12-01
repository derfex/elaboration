// # External modules
import { ChangeDetectorRef, Component, computed, DestroyRef, inject, type OnInit, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { MatButton } from '@angular/material/button'

// # Internal modules
import { PSProductsMediatorService } from '~integrator/data-access/ps-products/ps-products-mediator.service'
import { PSCartComponent } from '~ui/ps-cart/ps-cart.component'
import { PSCartService } from '~ui/ps-cart/ps-cart.service'
import type { PSCartState } from '~ui/ps-cart/ps-cart.service.type'
import { PSCategoriesSelectComponent } from '~ui/ps-categories/ps-categories-select/ps-categories-select.component'
import { PSProductsComponent } from '~ui/ps-products/ps-products.component'
import type { PSProductTableItem } from '~ui/ps-products/ps-products.type'

@Component({
  imports: [
    MatButton,

    // Provided by the app.
    PSCartComponent,
    PSCategoriesSelectComponent,
    PSProductsComponent,
  ],
  selector: 'app-pet-shop',
  styleUrl: './pet-shop.component.sass',
  templateUrl: './pet-shop.component.html',
})
export class PetShopComponent implements OnInit {
  // region ## Properties
  // region ### Injected
  readonly #cdr = inject(ChangeDetectorRef)
  readonly #destroyRef = inject(DestroyRef)
  readonly #psCartService = inject(PSCartService)
  readonly #psProductsMediatorService = inject(PSProductsMediatorService)
  // endregion ### Injected

  readonly #productsInListSelected = signal<readonly PSProductTableItem[]>([])

  protected readonly addToCartButtonDisabled = computed<boolean>(() => !this.#productsInListSelected().length)
  protected readonly addToCartButtonText = 'Add to cart'

  protected productsInList: readonly PSProductTableItem[] = []
  protected productsInCart: readonly PSProductTableItem[] = []

  #keysInCart: Set<number> = new Set()
  #products: readonly PSProductTableItem[] = []
  // endregion ## Properties

  // region ## Lifecycle hooks
  public ngOnInit(): void {
    this.#fetchProductsToCart()
    this.#fetchProductsToList()
  }
  // endregion ## Lifecycle hooks

  // region ## Methods
  protected addToCartButtonClickHandler(productsComponent: PSProductsComponent): void {
    this.#psCartService.addProducts(productsComponent.selected)
    productsComponent.clearSelection()
  }

  protected productsComponentSelectionChangedHandler(selected: readonly PSProductTableItem[]): void {
    this.#productsInListSelected.set(selected)
  }

  #fetchProductsToCart(): void {
    this.#psCartService.state.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe({
      error: (error: unknown): void => {
        throw error
      },
      next: (payload: PSCartState): void => {
        this.productsInCart = payload.items
        this.#keysInCart = payload.keysSet
        this.productsInList = this.#products.filter(this.#needInList, this)
      },
    })
  }

  #fetchProductsToList(): void {
    this.#psProductsMediatorService
      .readList()
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        error: (error: unknown): void => {
          throw error
        },
        next: (products: readonly PSProductTableItem[]): void => {
          this.#products = products
          this.productsInList = products.filter(this.#needInList, this)
          this.#cdr.markForCheck()
        },
      })
  }

  #needInList(product: PSProductTableItem): boolean {
    return !this.#keysInCart.has(product.id)
  }
  // endregion ## Methods
}
