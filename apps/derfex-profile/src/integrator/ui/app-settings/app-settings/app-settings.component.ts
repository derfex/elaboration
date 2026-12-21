import { Component, DestroyRef, inject, type OnInit, Renderer2, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { SettingsIconComponent } from '~ui-kit/interactive/button/settings-icon/settings-icon.component'
import { AppSettingsService } from '~ui/app-settings/app-settings/app-settings.service'
import { ColorSchemeSwitcherComponent } from '~ui/app-settings/color-scheme-switcher/color-scheme-switcher.component'
import { LocaleSwitcherComponent } from '~ui/app-settings/locale-switcher/locale-switcher/locale-switcher.component'

@Component({
  imports: [
    // Provided by the app.
    ColorSchemeSwitcherComponent,
    LocaleSwitcherComponent,
    SettingsIconComponent,
  ],
  selector: 'app-settings',
  styleUrl: './app-settings.component.sass',
  templateUrl: './app-settings.component.html',
})
export class AppSettingsComponent implements OnInit {
  readonly #appSettingsService = inject(AppSettingsService)
  readonly #destroyRef = inject(DestroyRef)
  readonly #renderer = inject(Renderer2)

  protected readonly containerExpandedCSSClassIsApplied = signal(false)

  public ngOnInit(): void {
    this.#appSettingsService.initAndObserve(this.#renderer).pipe(takeUntilDestroyed(this.#destroyRef)).subscribe()
  }

  protected toggleSettingsButtonClickHandler(): void {
    this.containerExpandedCSSClassIsApplied.set(!this.containerExpandedCSSClassIsApplied())
  }
}
