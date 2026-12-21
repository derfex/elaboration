import { Component, type Renderer2 } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { type Observable, of } from 'rxjs'
import { beforeEach, describe, expect, it } from 'vitest'
import { AppSettingsService } from '~ui/app-settings/app-settings/app-settings.service'
import { AppSettingsComponent } from './app-settings.component'

describe('AppSettingsComponent', (): void => {
  let component: AppSettingsComponent
  let fixture: ComponentFixture<AppSettingsComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({
      imports: [
        // TODO?: AppSettingsComponent,

        // Stubs.
        ColorSchemeSwitcherStubComponent,
        LocaleSwitcherStubComponent,
        SettingIconStubComponent,
      ],
      providers: [{ provide: AppSettingsService, useClass: AppSettingsStubService }],
    }).compileComponents()

    fixture = TestBed.createComponent(AppSettingsComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})

@Component({ selector: 'app-color-scheme-switcher', template: '' })
class ColorSchemeSwitcherStubComponent {}

@Component({ selector: 'app-locale-switcher', template: '' })
class LocaleSwitcherStubComponent {}

@Component({ selector: 'app-settings-icon', template: '' })
class SettingIconStubComponent {}

class AppSettingsStubService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public initAndObserve(renderer: Renderer2): Observable<void> {
    return of()
  }
}
