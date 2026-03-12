import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreHeroComponent } from '../../components/home/store-hero/store-hero.component';
import { StoreCategoriesComponent } from '../../components/home/store-categories/store-categories.component';
import { ProductsComponent } from '../../components/home/products/products.component';
import { PokemonCardsComponent } from '../../components/home/pokemon-cards/pokemon-cards.component';
import { TestimonialsComponent } from '../../components/home/testimonials/testimonials.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    StoreHeroComponent,
    StoreCategoriesComponent,
    ProductsComponent,
    PokemonCardsComponent,
    TestimonialsComponent
  ],
  template: `
    <app-store-hero></app-store-hero>
    <app-store-categories></app-store-categories>
    <app-products></app-products>
    <app-pokemon-cards></app-pokemon-cards>
    <app-testimonials></app-testimonials>
  `,
  styles: []
})
export class HomePageComponent {}
