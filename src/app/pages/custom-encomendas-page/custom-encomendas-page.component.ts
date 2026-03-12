import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/home/hero/hero.component';
import { HowItWorksComponent } from '../../components/home/how-it-works/how-it-works.component';
import { BudgetProcessComponent } from '../../components/home/budget-process/budget-process.component';
import { ProjectsGalleryComponent } from '../../components/home/projects-gallery/projects-gallery.component';
import { OrderFormComponent } from '../../components/home/order-form/order-form.component';
import { TestimonialsComponent } from '../../components/home/testimonials/testimonials.component';
import { CtaFinalComponent } from '../../components/home/cta-final/cta-final.component';

@Component({
  selector: 'app-custom-encomendas-page',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    HowItWorksComponent,
    BudgetProcessComponent,
    ProjectsGalleryComponent,
    OrderFormComponent,
    TestimonialsComponent,
    CtaFinalComponent
  ],
  template: `
    <div class="bg-bg-main pt-20">
      <app-hero></app-hero>
      <app-how-it-works></app-how-it-works>
      <app-budget-process></app-budget-process>
      <app-projects-gallery></app-projects-gallery>
      <app-order-form></app-order-form>
      <app-testimonials></app-testimonials>
      <app-cta-final></app-cta-final>
    </div>
  `,
  styles: []
})
export class CustomEncomendasPageComponent {}
