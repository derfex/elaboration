import { Component } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { type Observable, of } from 'rxjs'
import { beforeEach, describe, expect, it } from 'vitest'
import { LocaleSwitcherService } from '~integrator/data-access/locale/locale-switcher.service'
import type { AppLocale } from '~integrator/data-access/locale/locale.type'
import { LocaleSwitcherComponent } from './locale-switcher.component'

describe('LocaleSwitcherComponent', (): void => {
  let component: LocaleSwitcherComponent
  let fixture: ComponentFixture<LocaleSwitcherComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({
      imports: [
        // TODO?: LocaleSwitcherComponent,

        // Stubs.
        PentagonIconStubComponent,
      ],
      providers: [{ provide: LocaleSwitcherService, useClass: LocaleSwitcherStubService }],
    }).compileComponents()

    fixture = TestBed.createComponent(LocaleSwitcherComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})

@Component({ selector: 'app-pentagon-icon', template: '' })
class PentagonIconStubComponent {}

class LocaleSwitcherStubService {
  public get locale(): Observable<AppLocale> {
    return of('EN')
  }
}
