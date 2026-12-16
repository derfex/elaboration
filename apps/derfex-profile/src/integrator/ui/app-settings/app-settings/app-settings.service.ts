import { inject, type Renderer2, Service } from '@angular/core'
import { combineLatest, map, noop, type Observable } from 'rxjs'
import { LocaleSwitcherService } from '~integrator/data-access/locale/locale-switcher.service'
import type { AppLocale } from '~integrator/data-access/locale/locale.type'
import { LocalStorageService } from '~integrator/data-access/web-api/local-storage/local-storage.service'
import { AppThemeSwitcherService } from '~ui-kit/theming/app-theme-switcher.service'
import type { ThemeColorSchemeCodename } from '~ui-kit/theming/theming.type'

@Service()
export class AppSettingsService {
  readonly #appThemeSwitcherService = inject(AppThemeSwitcherService)
  readonly #localStorageService = inject(LocalStorageService)
  readonly #localeSwitcherService = inject(LocaleSwitcherService)

  public initAndObserve(renderer: Renderer2): Observable<void> {
    const locale = this.#initAndObserveLocale()
    const colorScheme = this.#initAndObserveThemeColorScheme(renderer)

    return combineLatest([locale, colorScheme]).pipe(map(noop))
  }

  #initAndObserveLocale(): Observable<void> {
    const localeLocalStorageKeyDeprecated = 'locale'
    const localeLocalStorageKey = appLocalStoragePrefix + localeLocalStorageKeyDeprecated

    const locale = this.#getItemFromLocalStorageWithMigration<AppLocale>(
      localeLocalStorageKey,
      localeLocalStorageKeyDeprecated,
    )
    if (locale) {
      this.#localeSwitcherService.locale = locale
    }

    return this.#localeSwitcherService.locale.pipe(
      map((locale: AppLocale): void => {
        this.#localStorageService.setItem(localeLocalStorageKey, locale)
      }),
    )
  }

  #initAndObserveThemeColorScheme(renderer: Renderer2): Observable<void> {
    const colorSchemeLocalStorageKeyDeprecated = 'colorScheme'
    const colorSchemeLocalStorageKey = appLocalStoragePrefix + colorSchemeLocalStorageKeyDeprecated

    const colorScheme = this.#getItemFromLocalStorageWithMigration<ThemeColorSchemeCodename>(
      colorSchemeLocalStorageKey,
      colorSchemeLocalStorageKeyDeprecated,
    )
    this.#appThemeSwitcherService.initColorScheme(renderer, colorScheme)

    return this.#appThemeSwitcherService.colorScheme.pipe(
      map((colorScheme: ThemeColorSchemeCodename): void => {
        this.#localStorageService.setItem(colorSchemeLocalStorageKey, colorScheme)
      }),
    )
  }

  #getItemFromLocalStorageWithMigration<T extends string>(key: string, deprecatedKey: string): T | null {
    let value = this.#localStorageService.getItem<T>(deprecatedKey)
    if (value) {
      this.#localStorageService.removeItem(deprecatedKey)
      this.#localStorageService.setItem(key, value)
    } else {
      value = this.#localStorageService.getItem<T>(key)
    }
    return value
  }
}

const appLocalStoragePrefix = 'derfex-profile→'
