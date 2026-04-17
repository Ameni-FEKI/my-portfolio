import { Component, computed, signal, AfterViewInit, OnDestroy } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslateModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly title = signal('Houssem FEKI');

  private readonly currentUrl = signal('/');
  protected readonly isHome = computed(() => {
    const url = this.currentUrl();
    const path = url.split('?')[0].split('#')[0];
    return path === '/' || path === '';
  });

  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private animationId!: number;
  private particles: any[] = [];
  private mouse = { x: 0, y: 0 };
  
  currentLang = 'fr';

  constructor(router: Router, private translate: TranslateService) {
    this.translate.setDefaultLang('fr');
    this.translate.use('fr');
    
    this.currentUrl.set(router.url || '/');
    router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.currentUrl.set(event.urlAfterRedirects));
  }

  switchLang(lang: string) {
    this.currentLang = lang;
    this.translate.use(lang);
  }

  ngAfterViewInit() {
    this.initScene();
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  private orbs: any[] = [];
  private targetScrollY = 0;
  private currentScrollY = 0;
  private time = 0;

  private initScene() {
    this.canvas = document.getElementById('bgCanvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;

    this.onResize();
    this.createParticles();
    this.animate();

    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('scroll', () => {
      this.targetScrollY = window.scrollY;
    });
  }

  private onResize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.createParticles();
  }

  private createParticles() {
    // 3 Massive, ultra-soft glowing focal points
    this.orbs = [
      // Cyan/Teal glow
      { x: 0.2, y: 0.3, radius: 450, color: 'rgba(45, 212, 191, 0.07)', speedX: 0.001, speedY: 0.0015, offset: 0 },
      // Violet/Purple glow
      { x: 0.8, y: 0.7, radius: 550, color: 'rgba(139, 92, 246, 0.07)', speedX: -0.0012, speedY: -0.0008, offset: Math.PI },
      // Pink/Magenta glow
      { x: 0.5, y: 0.5, radius: 650, color: 'rgba(236, 72, 153, 0.04)', speedX: 0.0008, speedY: -0.001, offset: Math.PI / 2 },
    ];
  }

  private animate() {
    // Smooth interpolation for scroll
    this.currentScrollY += (this.targetScrollY - this.currentScrollY) * 0.1;
    this.time += 1;

    // Clear frame
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Apply severe global blur to mix colors like a gradient mesh
    this.ctx.filter = 'blur(80px)';

    this.orbs.forEach(orb => {
      // Smooth endless sine-wave drifting
      const moveX = Math.sin(this.time * orb.speedX + orb.offset) * 200;
      const moveY = Math.cos(this.time * orb.speedY + orb.offset) * 200;

      // Parallax effect against scrolling
      const scrollParallax = this.currentScrollY * 0.3;

      const px = orb.x * this.canvas.width + moveX;
      const py = orb.y * this.canvas.height + moveY - scrollParallax;

      this.ctx.beginPath();
      this.ctx.arc(px, py, orb.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = orb.color;
      this.ctx.fill();
    });

    // Reset filter for next frame
    this.ctx.filter = 'none';

    this.animationId = requestAnimationFrame(() => this.animate());
  }
}
