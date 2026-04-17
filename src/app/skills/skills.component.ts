import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';

export interface SkillGroup {
  category: string;
  icon: string;
  skills: { name: string; primary?: boolean }[];
}

@Component({
  standalone: true,
  selector: 'app-skills',
  imports: [NgFor, TranslateModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly skillGroups: SkillGroup[] = [
    {
      category: 'SKILLS.CAT_FRONTEND',
      icon: '🎨',
      skills: [
        { name: 'Angular', primary: true },
        { name: 'React.js', primary: true },
        { name: 'TypeScript', primary: true },
        { name: 'JavaScript' },
        { name: 'HTML5' },
        { name: 'CSS3 / Modules' },
      ],
    },
    {
      category: 'SKILLS.CAT_BACKEND',
      icon: '⚙️',
      skills: [
        { name: 'Laravel / PHP', primary: true },
        { name: 'Node.js', primary: true },
        { name: '.NET (C#)', primary: true },
        { name: 'Java' },
        { name: 'Django / Python' },
        { name: 'C' },
      ],
    },
    {
      category: 'SKILLS.CAT_DATABASE',
      icon: '☁️',
      skills: [
        { name: 'MySQL', primary: true },
        { name: 'PostgreSQL', primary: true },
        { name: 'SQL Server' },
        { name: 'MongoDB' },
        { name: 'PL/SQL (Oracle)' },
      ],
    },
    {
      category: 'SKILLS.CAT_TOOLS',
      icon: '🛠️',
      skills: [
        { name: 'Linux', primary: true },
        { name: 'Bash', primary: true },
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'REST APIs' },
        { name: 'JWT Auth' },
      ],
    },
  ];
}
