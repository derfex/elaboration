import { Component } from '@angular/core'
import { DerfexLogotypeComponent } from '~ui-kit/identity/derfex-logotype/derfex-logotype.component'

@Component({
  imports: [
    // Provided by the app.
    DerfexLogotypeComponent,
  ],
  selector: 'app-layout-header',
  styleUrl: './layout-header.component.sass',
  templateUrl: './layout-header.component.html',
})
export class LayoutHeaderComponent {}
