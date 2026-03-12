import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartDrawerComponent } from '../cart-drawer/cart-drawer.component';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, CartDrawerComponent],
  template: `
    <nav [ngClass]="{'bg-bg-main/90 backdrop-blur-xl border-b border-white/5 shadow-2xl': isScrolled}"
         class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6">
      <div class="max-w-[1200px] mx-auto flex justify-between items-center">
        <!-- Brand Logo -->
        <div class="flex items-center gap-3 cursor-pointer group" routerLink="/">
          <div class="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-[0_0_20px_rgba(185,28,28,0.4)] group-hover:scale-110 transition-transform duration-300 italic">
            S
          </div>
          <div class="flex flex-col leading-none">
            <span class="text-2xl font-black tracking-tighter text-white italic">
              STYLE.<span class="text-primary">GEEK</span>
            </span>
            <span class="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mt-1">E-commerce Oficial</span>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-10">
          <a routerLink="/" routerLinkActive="text-primary" [routerLinkActiveOptions]="{exact: true}" 
             class="text-xs font-black uppercase tracking-widest hover:text-primary transition-all duration-300">🏪 INÍCIO</a>
          <a routerLink="/catalogo" routerLinkActive="text-primary" 
             class="text-xs font-black uppercase tracking-widest text-white/60 hover:text-primary transition-all duration-300">📦 CATÁLOGO</a>
          <a routerLink="/encomendas" routerLinkActive="text-primary" 
             class="text-xs font-black uppercase tracking-widest text-white/60 hover:text-primary transition-all duration-300">🛠 3DIMENSAO</a>
          
          <!-- Cart Icon -->
          <button (click)="isCartOpen = true" class="relative group p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-primary transition-all duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span *ngIf="(cart.count$ | async) as count" class="absolute -top-2 -right-2 w-6 h-6 bg-primary text-white text-[10px] font-black flex items-center justify-center rounded-lg shadow-xl shadow-primary/40 border border-white/20 animate-in zoom-in duration-300">
              {{ count }}
            </span>
          </button>

          <a href="https://wa.me/5595991429328" target="_blank" 
             class="btn-primary !py-3 !px-8 !text-xs !rounded-2xl">ATENDIMENTO</a>
        </div>

        <!-- Mobile Action Toggle -->
        <button (click)="isMenuOpen = !isMenuOpen" class="md:hidden p-3 bg-white/5 rounded-2xl border border-white/10 text-white hover:bg-white/10 transition-colors">
          @if (!isMenuOpen) {
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          }
        </button>
      </div>

      <!-- Mobile Navigation Overlay -->
      @if (isMenuOpen) {
        <div class="md:hidden absolute top-full left-0 right-0 bg-bg-main/95 backdrop-blur-3xl border-b border-white/5 p-8 flex flex-col gap-8 shadow-2xl animate-in slide-in-from-top duration-500">
          <a routerLink="/" (click)="isMenuOpen = false" class="text-2xl font-black italic tracking-tighter">INÍCIO</a>
          <a routerLink="/catalogo" (click)="isMenuOpen = false" class="text-2xl font-black italic tracking-tighter text-white/40">CATÁLOGO</a>
          <a routerLink="/encomendas" (click)="isMenuOpen = false" class="text-2xl font-black italic tracking-tighter text-white/40">3DIMENSAO</a>
          <div class="pt-6 border-t border-white/5">
            <a href="https://wa.me/5595991429328" (click)="isMenuOpen = false" class="btn-primary w-full shadow-primary/20">FALAR CONOSCO</a>
          </div>
        </div>
      }
    </nav>
    <app-cart-drawer [isOpen]="isCartOpen" (close)="isCartOpen = false"></app-cart-drawer>
  `,
  styles: []
})
export class NavbarComponent {
  isScrolled = false;
  isMenuOpen = false;
  isCartOpen = false;

  constructor(public cart: CartService) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }
}
