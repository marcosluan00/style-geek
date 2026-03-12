import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-bg-main pt-48 pb-20">
      <div class="section-container">
        <!-- Header -->
        <div class="mb-12 space-y-4">
          <h1 class="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter">
            CATÁLOGO <span class="text-primary italic">ALPHA</span>
          </h1>
          <p class="text-white/40 text-xl font-medium max-w-2xl">
            A maior curadoria de cultura geek de Roraima. Filtre sua busca e encontre seu próximo artefato.
          </p>
        </div>

        <!-- Marketplace Container -->
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Filters Sidebar -->
          <aside class="w-full lg:w-80 space-y-10">
            <div class="bg-bg-card border border-white/5 rounded-[2rem] p-8 space-y-8">
              <div>
                <h3 class="text-white font-black uppercase italic tracking-widest text-xs mb-6 text-primary">Categorias</h3>
                <div class="space-y-4">
                  @for (cat of categories; track cat) {
                    <label class="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" class="w-4 h-4 rounded border-white/10 bg-white/5 checked:bg-primary transition-all">
                      <span class="text-white/40 group-hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest">{{ cat }}</span>
                    </label>
                  }
                </div>
              </div>

              <div>
                <h3 class="text-white font-black uppercase italic tracking-widest text-xs mb-6 text-primary">Preço</h3>
                <div class="space-y-4">
                   <div class="flex gap-2">
                     <input type="text" placeholder="Min" class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[10px] font-black text-white focus:border-primary transition-all">
                     <input type="text" placeholder="Max" class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[10px] font-black text-white focus:border-primary transition-all">
                   </div>
                </div>
              </div>

              <div>
                <h3 class="text-white font-black uppercase italic tracking-widest text-xs mb-6 text-primary">Franquias</h3>
                <div class="space-y-4">
                  @for (fran of franchises; track fran) {
                    <label class="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" class="w-4 h-4 rounded border-white/10 bg-white/5 checked:bg-primary transition-all">
                      <span class="text-white/40 group-hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest">{{ fran }}</span>
                    </label>
                  }
                </div>
              </div>
            </div>
          </aside>

          <!-- Product Grid -->
          <main class="flex-1">
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              @for (prod of products; track prod.name) {
                <div class="bg-bg-card border border-white/5 rounded-[2.5rem] overflow-hidden group hover:border-primary/40 transition-all duration-700">
                  <div class="aspect-square relative overflow-hidden bg-black">
                    <img [src]="prod.image" [alt]="prod.name" class="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">
                    <div class="absolute top-4 right-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-2xl">
                      {{ prod.category }}
                    </div>
                  </div>
                  <div class="p-8 space-y-4">
                    <h3 class="text-white font-black uppercase italic tracking-tighter text-xl group-hover:text-primary transition-colors">
                      {{ prod.name }}
                    </h3>
                    <p class="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">
                      {{ prod.franchise }}
                    </p>
                    <div class="flex justify-between items-center pt-4">
                      <span class="text-2xl font-black text-white italic">R$ {{ prod.price }}</span>
                      <button (click)="cart.addToCart(prod)" class="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-all group/btn">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white group-hover/btn:scale-125 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              }
            </div>
          </main>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CatalogPageComponent {
  categories = ['Action Figures', 'Camisas', 'Canecas', 'Pokémon TCG', 'Quadros'];
  franchises = ['One Piece', 'Dragon Ball', 'Star Wars', 'Naruto', 'Marvel', 'Pokémon'];
  
  constructor(public cart: CartService) {}

  products = [
    { name: 'Camisa Alpha - Akira', category: 'Camisas', franchise: 'Geral', price: '89.90', image: 'assets/images/hero_geek_store.png' },
    { name: 'Mug Sith Legacy', category: 'Canecas', franchise: 'Star Wars', price: '45.00', image: 'assets/images/cat_keychains.png' },
    { name: 'Samurai V - Custom Figure', category: 'Action Figures', franchise: 'Geral', price: '350.00', image: 'assets/images/cat_action_figures.png' },
    { name: 'Luffy Nika - Premium Card', category: 'Pokémon TCG', franchise: 'One Piece', price: '120.00', image: 'assets/images/cat_custom_projects.png' },
    { name: 'Cloud Strife VII', category: 'Action Figures', franchise: 'FF VII', price: '420.00', image: 'assets/images/cat_corporate.png' },
    { name: 'Quadro Cyber Board', category: 'Quadros', franchise: 'Cyberpunk', price: '150.00', image: 'assets/images/cat_custom_projects.png' },
    { name: 'Zoro Enma - Statue', category: 'Action Figures', franchise: 'One Piece', price: '580.00', image: 'assets/images/cat_action_figures.png' },
    { name: 'Caneca Shinobi', category: 'Canecas', franchise: 'Naruto', price: '49.00', image: 'assets/images/cat_keychains.png' },
    { name: 'Hollow Knight Collector', category: 'Action Figures', franchise: 'Hollow Knight', price: '210.00', image: 'assets/images/test_wizard.png' }
  ];
}
