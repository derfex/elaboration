import { Component } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it } from 'vitest'
import { WINDOW } from '~integrator/data-access/web-api/window.token'
import { relax } from '~integrator/dev/util-dev.adapter'
import { HeaderSectionComponent } from './header-section.component'

describe('HeaderSectionComponent', (): void => {
  let component: HeaderSectionComponent
  let fixture: ComponentFixture<HeaderSectionComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({
      imports: [
        // Stubs.
        AppSettingsStubComponent,
        LayoutHeaderStubComponent,
      ],
      providers: [
        // Provided by the app.
        { provide: WINDOW, useValue: WINDOWStubToken },
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(HeaderSectionComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})

@Component({ selector: 'app-settings', template: '' })
class AppSettingsStubComponent {}

@Component({ selector: 'app-layout-header', template: '' })
class LayoutHeaderStubComponent {}

const WINDOWStubToken = {
  matchMedia(/*query: string*/): MediaQueryList {
    return {
      addEventListener: relax,
      matches: true,
    } as unknown as MediaQueryList
  },
}
