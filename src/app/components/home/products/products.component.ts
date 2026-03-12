import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section id="produtos" class="py-24 bg-[#050505] relative overflow-hidden">
      <!-- Background Geek Watermark -->
      <div class="absolute top-0 right-0 opacity-[0.02] pointer-events-none -mr-20 mt-20 rotate-12 select-none">
          <span class="text-[30vw] font-black uppercase italic leading-none">GEEK</span>
      </div>

      <div class="section-container relative z-10">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div class="space-y-4 max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/30 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(185,28,28,0.2)]">
              Vitrine Style.Geek Premium
            </div>
            <h2 class="text-4xl md:text-7xl font-black text-white italic leading-[1.1] uppercase tracking-tighter">
              COLEÇÕES DE <br> 
              <span class="text-primary drop-shadow-[0_0_15px_rgba(185,28,28,0.5)]">ALTO NÍVEL</span>
            </h2>
            <p class="text-white/40 text-lg font-medium max-w-lg">Curadoria exclusiva dos itens mais raros e desejados do multiverso.</p>
          </div>
          <a routerLink="/catalogo" class="btn-secondary shadow-lg">Ver Catálogo Completo</a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          @for (product of products; track product.id) {
            <div class="group relative bg-[#0A0A0A] rounded-[2.5rem] p-4 border border-white/5 hover:border-primary/40 hover:shadow-[0_0_40px_rgba(185,28,28,0.1)] transition-all duration-700 flex flex-col h-full overflow-hidden">
              <!-- Overlay Glow -->
              <div class="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/5 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <!-- Product Image -->
              <div class="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black mb-6">
                <img [src]="product.image" [alt]="product.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100">
                <div class="absolute top-4 left-4">
                  <span class="px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-primary border border-white/10">
                    {{ product.category }}
                  </span>
                </div>
              </div>

              <!-- Product Info -->
              <div class="px-2 space-y-4 flex-grow relative z-10">
                <h3 class="text-xl font-black text-white leading-tight italic uppercase tracking-tighter group-hover:text-primary transition-colors cursor-pointer">
                    {{ product.name }}
                </h3>
                
                <div class="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <div class="flex flex-col">
                        <span class="text-[10px] font-black uppercase tracking-widest text-white/30">Investimento</span>
                        <span class="text-2xl font-black text-white italic tracking-tighter">
                            <span class="text-sm opacity-40 mr-1">R$</span>{{ product.price }}
                        </span>
                    </div>
                    <button (click)="cart.addToCart(product)" class="w-12 h-12 bg-white/5 text-white border border-white/10 rounded-2xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-500 shadow-xl group/btn">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 group-hover/btn:scale-125 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                          <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
                        </svg>
                    </button>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ProductsComponent {
  constructor(public cart: CartService) {}

  products = [
    { id: 1, name: 'Zoro Master Star Piece', category: 'Action Figure', price: '289,90', image: 'assets/images/cat_action_figures.png' },
    { id: 2, name: 'Quadro Personalizado Anime', category: 'Quadros', price: '89,90', image: 'assets/images/cat_custom_projects.png' },
    { id: 3, name: 'Caneca Jujutsu Kaisen', category: 'Canecas', price: '45,00', image: 'assets/images/cat_keychains.png' },
    { id: 4, name: 'Chaveiro Geek Premium', category: 'Acessórios', price: '25,00', image: 'assets/images/cat_corporate.png' },
    { id: 5, name: 'Camisa Streetwear Anime', category: 'Vestuário', price: '120,00', image: 'assets/images/hero_geek_store.png' },
    { id: 6, name: 'Short Nerd Lifestyle', category: 'Vestuário', price: '95,00', image: 'assets/images/test_wizard.png' }
  ];
}
