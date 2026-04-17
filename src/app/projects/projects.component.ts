import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  type: string;
  github?: string;
  liveUrl?: string;
  image: string;
  featured?: boolean;
}

@Component({
  standalone: true,
  selector: 'app-projects',
  imports: [NgFor, NgIf, RouterLink, TranslateModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects: Project[] = [

    {
      title: 'PROJECTS.PROJ_1_TITLE',
      description: 'PROJECTS.PROJ_1_DESC',
      tech: ['flutter', 'dart', 'firebase'],
      type: 'PROJECTS.PROJ_1_TYPE',
      github: 'https://github.com/houssemfekidev/Smart_gym',
      liveUrl: 'https://smartgym20252026.web.app/',
      image: '/images/gym.png',
      featured: true,
    },
    {
      title: 'PROJECTS.PROJ_2_TITLE',
      description: 'PROJECTS.PROJ_2_DESC',
      tech: ['Django', 'Python', 'PostgreSQL', 'Tailwind'],
      type: 'PROJECTS.PROJ_2_TYPE',
      github: 'https://github.com/houssemfekidev/eLearning-Platform',
      liveUrl: 'https://houssemfeki212.pythonanywhere.com/',
      image: '/images/platform.png',
      featured: true,
    },

    {
      title: 'PROJECTS.PROJ_4_TITLE',
      description: 'PROJECTS.PROJ_4_DESC',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB'],
      type: 'PROJECTS.PROJ_4_TYPE',
      github: 'https://github.com/houssemfekidev/company-management-platform',
      image: '/images/Company.png',
      featured: false,
    },
    {
      title: 'PROJECTS.PROJ_5_TITLE',
      description: 'PROJECTS.PROJ_5_DESC',
      tech: ['Java', 'JavaFX', 'MySQL'],
      type: 'PROJECTS.PROJ_5_TYPE',
      github: 'https://github.com/houssemfekidev/Hospital-Management-System',
      image: '/images/Medical.jpg',
      featured: false,
    },

    {
      title: 'PROJECTS.PROJ_6_TITLE',
      description: 'PROJECTS.PROJ_6_DESC',
      tech: ['C', 'Data Structures', 'File I/O'],
      type: 'PROJECTS.PROJ_6_TYPE',
      github: '#',
      image: '/images/Parking.jpg',
      featured: false,
    },
  ];

  readonly allTags = ['All', 'Web', 'Mobile', 'Desktop', 'ASP.NET', 'Django', 'React', 'Angular', 'Java', 'C'];
  selectedTag = 'All';

  get featuredProjects() {
    return this.projects.filter((p) => p.featured);
  }

  get otherProjects() {
    return this.projects.filter((p) => {
      if (p.featured) return false;
      if (this.selectedTag === 'All') return true;

      const combinedTechAndType = [...p.tech, p.type].map(t => t.toLowerCase());
      const target = this.selectedTag.toLowerCase();

      // Special logic for category groups
      if (target === 'web') {
        return combinedTechAndType.some(t => t.includes('web') || t.includes('react') || t.includes('angular') || t.includes('django'));
      }
      if (target === 'mobile') {
        return combinedTechAndType.some(t => t.includes('mobile') || t.includes('flutter') || t.includes('dart'));
      }
      if (target === 'desktop') {
        return combinedTechAndType.some(t => t.includes('desktop') || t.includes('wpf') || t.includes('c#') || t.includes('javafx') || t.includes('java'));
      }
      if (target === 'c') {
        return combinedTechAndType.some(t => t === 'c' || t.includes('system'));
      }

      return combinedTechAndType.some(t => t.includes(target));
    });
  }

  setTag(tag: string) {
    this.selectedTag = tag;
  }
}
