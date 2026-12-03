import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

type PhotoCategory = 'Workplace' | 'Field' | 'Milestone';
type HighlightIcon = 'erp' | 'plantation' | 'reporting' | 'production';

interface ExperiencePhoto {
  title: string;
  src: string | null;
  alt: string;
  caption: string;
  category: PhotoCategory;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
}

interface ExperienceRole {
  title: string;
  type: string;
  start: string;
  startIso: string;
  end: string;
  endIso: string | null;
  current: boolean;
  summary: string;
}

interface ProjectHighlight {
  client: string;
  title: string;
  description: string;
  tags: string[];
  icon: HighlightIcon;
  featured?: boolean;
  emphasis?: string;
  tier?: 'flagship' | 'deployment' | 'client';
}

@Component({
  selector: 'app-professional-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './professional-experience.component.html',
  styleUrls: ['./professional-experience.component.scss']
})
export class ProfessionalExperienceComponent implements AfterViewInit, OnDestroy {
  @ViewChild('lightbox') lightbox!: ElementRef<HTMLDialogElement>;

  readonly technologies = [
    'ASP.NET Core (.NET 6/8)',
    'C#',
    'React',
    'Clean Architecture',
    'RabbitMQ',
    'Dapper',
    'EF Core',
    'SQL Server',
    'T-SQL',
    'Redis',
    'Docker',
    'Azure DevOps',
    'SSDT',
    'REST APIs'
  ];

  readonly roles: ExperienceRole[] = [
    {
      title: 'Associate Software Engineer',
      type: 'Contract',
      start: 'Aug 2026',
      startIso: '2026-08',
      end: 'Present',
      endIso: null,
      current: true,
      summary: 'Develop ERP features across finance, payroll, inventory, sales, and plantation operations; collaborate with QA on defect resolution, release validation, and client requirements.'
    },
    {
      title: 'Software Engineer Intern',
      type: 'Internship',
      start: 'Feb 2026',
      startIso: '2026-02',
      end: 'Aug 2026',
      endIso: '2026-08',
      current: false,
      summary: 'Completed a six-month internship in full-stack ERP development, reporting, and deployment support; promoted to Associate Software Engineer.'
    }
  ];

  readonly responsibilities = [
    'Contributed 84 merged pull requests across four enterprise ERP platforms using React, ASP.NET Core, and SQL Server',
    'Full-stack module architecture with Clean Architecture, Dapper, EF Core, T-SQL stored procedures, and RabbitMQ',
    'Production debugging, regression testing, code reviews, and release validation with QA and project leads',
    'Direct on-site client rollouts, user training, and digital weighment validation across plantation estates'
  ];

  readonly flagshipProject: ProjectHighlight = {
    client: 'Lankem ERP',
    title: 'Enterprise Resource Planning Platform',
    description: 'Built five Fixed Assets screens end-to-end with depreciation schedules, audit history, and transaction-safe batch posting. Redesigned Payroll GL Mapping with core accounting synchronization, restored RabbitMQ-based salary execution, and extended Gratis issuance, crop forecast uploads, mobile attendance filters, and Excel reporting.',
    tags: ['React', 'ASP.NET Core', 'C#', 'RabbitMQ', 'Dapper', 'SQL Server'],
    icon: 'erp',
    featured: true,
    tier: 'flagship'
  };

  readonly deploymentProject: ProjectHighlight = {
    client: 'SLSPC Estate Digitalization',
    title: 'Plantation Management & On-Site Field Rollout',
    description: 'Resolved employee registration, approval, payroll, and attendance permission defects; supported a five-day Rangalla Tea Estate rollout with hands-on user training and digital weighment validation across mobile and web platforms.',
    tags: ['On-Site Rollout', 'Client Training', 'Digital Weighment', 'Mobile & Web'],
    emphasis: 'On-Site Rollout',
    icon: 'plantation',
    tier: 'deployment'
  };

  readonly secondaryProjects: ProjectHighlight[] = [
    {
      client: 'Ispahani ERP (Cultive8)',
      title: 'Dryer Mouth & Finished Good Production',
      description: 'Implemented Dryer Mouth and Finished Good Production screens end-to-end, including nine SQL stored procedures, schema changes, REST APIs, and role-based permissions.',
      tags: ['9 Stored Procedures', 'Schema Design', 'RBAC', 'Full-Stack'],
      icon: 'production',
      tier: 'client'
    },
    {
      client: 'Browns Agri ERP',
      title: 'Operational & Checkroll Reporting',
      description: 'Enhanced 20+ operational and checkroll reports with cascading filters and exports; improved GTN/GRN tracking, download audit details, and SQL data reliability.',
      tags: ['20+ Reports', 'GTN / GRN', 'SQL Reliability', 'Exports'],
      icon: 'reporting',
      tier: 'client'
    }
  ];

  readonly photos: ExperiencePhoto[] = [
    {
      title: 'SLSPC Field Deployment & Training',
      src: 'assets/professional-experience/slspc-field-deployment-training.jpg',
      alt: 'Training estate supervisors during SLSPC deployment',
      caption: 'Training estate supervisors on the mobile app and web dashboard',
      category: 'Field',
      objectPosition: 'center 26%'
    },
    {
      title: 'Agrithmics / Cultive8 HQ',
      src: 'assets/professional-experience/agrithmics-office.jpg',
      alt: 'Agrithmics (Cultive8) headquarters',
      caption: 'At the Agrithmics (Cultive8) office',
      category: 'Workplace',
      objectPosition: 'center 18%'
    },
    {
      title: 'SLSPC Plantation Site',
      src: 'assets/professional-experience/slspc-field-deployment-site.jpg',
      alt: 'On-site during SLSPC plantation deployment',
      caption: 'On-site during the five-day Rangalla Tea Estate rollout',
      category: 'Field',
      objectPosition: 'center 22%'
    }
  ];

  activeIndex: number | null = null;
  private previousOverflow = '';
  private triggerElement: HTMLElement | null = null;
  private scrollLocked = false;
  private touchStartX: number | null = null;
  private revealObserver?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  get activePhoto(): ExperiencePhoto | null {
    return this.activeIndex === null ? null : this.photos[this.activeIndex];
  }

  ngAfterViewInit(): void {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') return;

    const root = this.host.nativeElement;
    root.classList.add('reveal-ready');
    this.revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          this.revealObserver?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    root.querySelectorAll('.reveal').forEach(el => this.revealObserver!.observe(el));
  }

  openPhoto(index: number): void {
    if (!this.photos[index]) return;
    this.triggerElement = document.activeElement as HTMLElement | null;
    this.activeIndex = index;
    this.lightbox.nativeElement.showModal();
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.scrollLocked = true;
  }

  closePhoto(): void {
    this.lightbox.nativeElement.close();
  }

  onDialogClosed(): void {
    this.activeIndex = null;
    this.restoreScroll();
    this.triggerElement?.focus({ preventScroll: true });
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.lightbox.nativeElement) this.closePhoto();
  }

  movePhoto(direction: number): void {
    if (this.activeIndex !== null) {
      this.activeIndex = (this.activeIndex + direction + this.photos.length) % this.photos.length;
    }
  }

  goToPhoto(index: number): void {
    if (this.photos[index]) this.activeIndex = index;
  }

  onGalleryKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      this.movePhoto(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.clientX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? this.touchStartX) - this.touchStartX;
    if (Math.abs(deltaX) > 50) this.movePhoto(deltaX < 0 ? 1 : -1);
    this.touchStartX = null;
  }

  onPhotoError(photo: ExperiencePhoto): void {
    photo.src = null;
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    if (this.lightbox?.nativeElement.open) this.lightbox.nativeElement.close();
    this.restoreScroll();
  }

  private restoreScroll(): void {
    if (this.scrollLocked) {
      document.body.style.overflow = this.previousOverflow;
      this.scrollLocked = false;
    }
  }
}
