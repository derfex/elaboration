// # External modules
import { Component, DestroyRef, inject, type OnInit } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { FormsModule } from '@angular/forms'
import { MatOption } from '@angular/material/core'
import { MatFormField, MatLabel } from '@angular/material/input'
import { MatSelect } from '@angular/material/select'

// # Internal modules
import type { PSProductCategory } from '~entities/ps-product-categories/ps-product-categories.type'
import { PSProductCategoriesMediatorService } from '~integrator/data-access/ps-product-categories/ps-product-categories-mediator.service'

@Component({
  imports: [
    FormsModule,
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,

    //
  ],
  selector: 'app-ps-categories-select',
  styleUrl: './ps-categories-select.component.sass',
  templateUrl: './ps-categories-select.component.html',
})
export class PSCategoriesSelectComponent implements OnInit {
  // region ## Properties
  // region ### Injected
  readonly #destroyRef = inject(DestroyRef)
  readonly #psProductCategoriesMediatorService = inject(PSProductCategoriesMediatorService)
  // endregion ### Injected

  protected items: readonly PSProductCategory[] = []
  protected selectedID: number | null = null
  // endregion ## Properties

  // region ## Lifecycle hooks
  public ngOnInit(): void {
    this.#fetchCategories()
  }
  // endregion ## Lifecycle hooks

  // region ## Public API
  public get selected(): number {
    return this.selectedID ?? 0
  }
  // endregion ## Public API

  // region ## Methods
  #fetchCategories(): void {
    this.#psProductCategoriesMediatorService
      .readList()
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        error: (error: unknown): void => {
          throw error
        },
        next: (data: readonly PSProductCategory[]): void => {
          this.items = data
        },
      })
  }
  // endregion ## Methods
}
