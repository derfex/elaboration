import { Component, DestroyRef, inject, type OnInit, Renderer2, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { PentagonIconComponent } from '~ui-kit/interactive/switch-button/pentagon-icon/pentagon-icon.component'
import { AppThemeSwitcherService } from '~ui-kit/theming/app-theme-switcher.service'
import type { ThemeColorSchemeCodename } from '~ui-kit/theming/theming.type'

@Component({
  imports: [PentagonIconComponent],
  selector: 'app-color-scheme-switcher',
  styleUrl: './color-scheme-switcher.component.sass',
  templateUrl: './color-scheme-switcher.component.html',
})
export class ColorSchemeSwitcherComponent implements OnInit {
  readonly #appThemeSwitcherService = inject(AppThemeSwitcherService)
  readonly #destroyRef = inject(DestroyRef)
  readonly #renderer = inject(Renderer2)

  readonly #colorSchemeListMap = this.#generateColorSchemeListMap()
  protected readonly colorSchemes = signal(this.#colorSchemeListMap.get('system') as ColorSchemesForTemplate)

  public ngOnInit(): void {
    this.#appThemeSwitcherService.colorScheme
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe((colorScheme: ThemeColorSchemeCodename): void => {
        this.colorSchemes.set(this.#colorSchemeListMap.get(colorScheme) as ColorSchemesForTemplate)
      })
  }

  protected buttonClickHandler(colorScheme: ThemeColorSchemeCodename): void {
    this.#appThemeSwitcherService.switchColorScheme(this.#renderer, colorScheme)
  }

  #generateColorSchemeForTemplateList([darkChecked, lightChecked, systemChecked]: readonly [
    boolean,
    boolean,
    boolean,
  ]): ColorSchemesForTemplate {
    return [
      {
        ariaChecked: darkChecked,
        codename: 'dark',
        disabled: darkChecked,
        label: 'Dark',
      },
      {
        ariaChecked: systemChecked,
        codename: 'system',
        disabled: systemChecked,
        label: 'System',
      },
      {
        ariaChecked: lightChecked,
        codename: 'light',
        disabled: lightChecked,
        label: 'Light',
      },
    ]
  }

  #generateColorSchemeListMap(): ReadonlyMap<ThemeColorSchemeCodename, ColorSchemesForTemplate> {
    return new Map<ThemeColorSchemeCodename, ColorSchemesForTemplate>([
      ['dark', this.#generateColorSchemeForTemplateList([true, false, false])],
      ['light', this.#generateColorSchemeForTemplateList([false, true, false])],
      ['system', this.#generateColorSchemeForTemplateList([false, false, true])],
    ])
  }
}

interface ColorSchemeForTemplate {
  readonly ariaChecked: boolean
  readonly codename: ThemeColorSchemeCodename
  readonly disabled: boolean
  readonly label: string
}
type ColorSchemesForTemplate = readonly ColorSchemeForTemplate[]
