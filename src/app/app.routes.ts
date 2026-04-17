import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ProjectsComponent } from './projects/projects.component';
import { SkillsComponent } from './skills/skills.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home · Portfolio',
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About · Portfolio',
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'Projects · Portfolio',
  },
  {
    path: 'skills',
    component: SkillsComponent,
    title: 'Skills · Portfolio',
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact · Portfolio',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
