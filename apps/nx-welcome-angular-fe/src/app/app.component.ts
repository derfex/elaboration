import { Component } from '@angular/core'
import { RouterModule } from '@angular/router'
import { NxWelcomeComponent } from './nx-welcome.component'

@Component({
  imports: [NxWelcomeComponent, RouterModule],
  selector: 'app-root',
  styleUrl: './app.component.sass',
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly title = 'nx-welcome-angular-fe'
}
