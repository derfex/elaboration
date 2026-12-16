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

    let locale
    const localeDeprecated = this.#localStorageService.getItem<AppLocale>(localeLocalStorageKeyDeprecated)
    if (localeDeprecated) {
      locale = localeDeprecated
      this.#localStorageService.removeItem(localeLocalStorageKeyDeprecated)
      this.#localStorageService.setItem(localeLocalStorageKey, locale)
      this.#localeSwitcherService.locale = locale
    } else {
      locale = this.#localStorageService.getItem<AppLocale>(localeLocalStorageKey)
      if (locale) {
        this.#localeSwitcherService.locale = locale
      }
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

    let colorScheme
    const colorSchemeDeprecated = this.#localStorageService.getItem<ThemeColorSchemeCodename>(
      colorSchemeLocalStorageKeyDeprecated,
    )
    if (colorSchemeDeprecated) {
      colorScheme = colorSchemeDeprecated
      this.#localStorageService.removeItem(colorSchemeLocalStorageKeyDeprecated)
      this.#localStorageService.setItem(colorSchemeLocalStorageKey, colorScheme)
    } else {
      colorScheme = this.#localStorageService.getItem<ThemeColorSchemeCodename>(colorSchemeLocalStorageKey)
    }
    this.#appThemeSwitcherService.initColorScheme(renderer, colorScheme)

    return this.#appThemeSwitcherService.colorScheme.pipe(
      map((colorScheme: ThemeColorSchemeCodename): void => {
        this.#localStorageService.setItem(colorSchemeLocalStorageKey, colorScheme)
      }),
    )
  }
}

const appLocalStoragePrefix = 'derfex-profile→'
