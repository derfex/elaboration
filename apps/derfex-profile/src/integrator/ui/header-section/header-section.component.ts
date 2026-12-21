import { Component } from '@angular/core'
import { LayoutHeaderComponent } from '~ui-kit/layout/layout-header/layout-header.component'
import { AppSettingsComponent } from '~ui/app-settings/app-settings/app-settings.component'

@Component({
  imports: [
    // Provided by the app.
    AppSettingsComponent,
    LayoutHeaderComponent,
  ],
  selector: 'app-header-section',
  styleUrl: './header-section.component.sass',
  templateUrl: './header-section.component.html',
})
export class HeaderSectionComponent {}
