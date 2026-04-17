import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [TranslateModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly name = 'Houssem FEKI';

  // Personal info
  readonly email = 'houssem.feki.dev@gmail.com';
  readonly github = 'https://github.com/houssemfekidev';
  readonly linkedin = 'https://www.linkedin.com/in/houssem-feki-26b213375';

  // Stats
  readonly completedProjects = '+5';
  readonly internshipCount = '3';
  readonly currentYear = '2026';


}