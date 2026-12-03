import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it } from 'vitest'
import { NxWelcomeComponent } from '~integrator/angular-example/nx-welcome/nx-welcome.component'
import { AppComponent } from './app.component'

describe('AppComponent', (): void => {
  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, NxWelcomeComponent],
    }).compileComponents()
  })

  it('should render title', async (): Promise<void> => {
    const fixture: ComponentFixture<AppComponent> = TestBed.createComponent(AppComponent)
    await fixture.whenStable()
    const compiled = fixture.nativeElement as HTMLElement
    expect(compiled.querySelector('h1')?.textContent).toContain('Welcome nx-welcome-angular-fe')
  })
})
