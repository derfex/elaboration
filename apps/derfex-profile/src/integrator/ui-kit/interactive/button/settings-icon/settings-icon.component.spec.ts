import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it } from 'vitest'
import { SettingsIconComponent } from './settings-icon.component'

describe('SettingsIconComponent', (): void => {
  let component: SettingsIconComponent
  let fixture: ComponentFixture<SettingsIconComponent>

  beforeEach(async (): Promise<void> => {
    await TestBed.configureTestingModule({}).compileComponents()

    fixture = TestBed.createComponent(SettingsIconComponent)
    component = fixture.componentInstance
  })

  it('should create', (): void => {
    expect(component).toBeTruthy()
  })
})
