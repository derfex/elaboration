import { Component } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { type Observable, of } from 'rxjs'
import { beforeEach, describe, expect, it } from 'vitest'
import { relax } from '~integrator/dev/util-dev.adapter'
import { AppThemeSwitcherService } from '~ui-kit/theming/app-theme-switcher.service'
import type { ThemeColorSchemeCodename } from '~ui-kit/theming/theming.type'
import { ColorSchemeSwitcherComponent } from './color-scheme-switcher.component'

describe('ColorSchemeSwitcherComponent', (): void => {
  let component: ColorSchemeSwitcherComponent
  let fixture: ComponentFixture<ColorSchemeSwitcherComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({
      imports: [
        // TODO?: ColorSchemeSwitcherComponent,

        // Stubs.
        PentagonIconStubComponent,
      ],
      providers: [{ provide: AppThemeSwitcherService, useClass: AppThemeSwitcherStubService }],
    }).compileComponents()

    fixture = TestBed.createComponent(ColorSchemeSwitcherComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})

@Component({ selector: 'app-pentagon-icon', template: '' })
class PentagonIconStubComponent {}

class AppThemeSwitcherStubService {
  public get colorScheme(): Observable<ThemeColorSchemeCodename> {
    return of()
  }

  public switchColorScheme = relax
}
