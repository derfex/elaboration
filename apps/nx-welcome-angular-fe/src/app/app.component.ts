import { Component } from '@angular/core'
import { RouterModule } from '@angular/router'
import { NxWelcomeComponent } from '~integrator/angular-example/nx-welcome/nx-welcome.component'

@Component({
  imports: [
    RouterModule,

    // Provided by the app.
    NxWelcomeComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.component.sass',
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly title = 'nx-welcome-angular-fe'
}
