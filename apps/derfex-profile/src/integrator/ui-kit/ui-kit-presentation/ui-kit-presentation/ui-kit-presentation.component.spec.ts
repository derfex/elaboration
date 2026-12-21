import { Component } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it } from 'vitest'
import { UIKitPresentationComponent } from './ui-kit-presentation.component'

describe('UIKitPresentationComponent', (): void => {
  let component: UIKitPresentationComponent
  let fixture: ComponentFixture<UIKitPresentationComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({
      imports: [
        // Stubs.
        ColorsPresentationStubComponent,
        PentagonIconStubComponent,
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(UIKitPresentationComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})

@Component({ selector: 'app-colors-presentation', template: '' })
class ColorsPresentationStubComponent {}

@Component({ selector: 'app-pentagon-icon', template: '' })
class PentagonIconStubComponent {}
