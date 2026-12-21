import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it } from 'vitest'
import { PentagonIconComponent } from './pentagon-icon.component'

describe('PentagonIconComponent', (): void => {
  let component: PentagonIconComponent
  let fixture: ComponentFixture<PentagonIconComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({}).compileComponents()

    fixture = TestBed.createComponent(PentagonIconComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})
