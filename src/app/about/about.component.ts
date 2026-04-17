import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  selector: 'app-about',
  imports: [NgFor, RouterLink, TranslateModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly location = 'Sfax, Tunisia / Paris, France';
  readonly education = "Bachelor's - ISET Sfax (2023-2026)";




  readonly highlights: string[] = [
    'Full-Stack Web Development',
    'Angular & Laravel',
    'React & Vite',
    'Java & Spring / JavaFX',
    'Django & Python',
    'Node.js & Express',
    'Database Design (MySQL, MongoDB)',
    'Linux System Administration',
    'Problem Solving & Continuous Learning',
  ];

  readonly experiences = [
    {
      title: 'ABOUT.EXP_1_TITLE',
      company: 'ASM Tunisie',
      period: 'Feb 2026 — Jun 2026',
      type: 'Internship',
      description: 'ABOUT.EXP_1_DESC',
      skills: ['Angular', 'TypeScript', 'Laravel', 'MySQL'],
      icon: '🏋️'
    },
    {
      title: 'ABOUT.EXP_2_TITLE',
      company: 'Creabridge',
      period: 'Jan 2025 — Feb 2025',
      type: 'Internship',
      description: 'ABOUT.EXP_2_DESC',
      skills: ['React 18', 'Vite', 'React Router', 'Axios'],
      icon: '💻'
    },
    {
      title: 'ABOUT.EXP_3_TITLE',
      company: 'DAS HAUS Marketing',
      period: 'Jul 2024 — Aug 2024',
      type: 'Internship',
      description: 'ABOUT.EXP_3_DESC',
      skills: ['Linux', 'Bash', 'SSH', 'System Administration'],
      icon: '🐧'
    },
    {
      title: 'ABOUT.EXP_4_TITLE',
      company: 'ISET Sfax',
      period: '2023 — Present',
      type: 'Education',
      description: 'ABOUT.EXP_4_DESC',
      skills: ['CS Fundamentals', 'Data Structures', 'Web Tech', 'Software Design'],
      icon: '🎓'
    },
  ];
}
