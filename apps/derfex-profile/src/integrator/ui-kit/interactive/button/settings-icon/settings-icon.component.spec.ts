import { type ComponentFixture, TestBed } from '@angular/core/testing'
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
