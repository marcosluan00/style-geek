import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-store-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="relative w-full h-[750px] md:h-[900px] overflow-hidden bg-bg-main flex items-center pt-40">
      <!-- Background Video/Image Layer with Watermarks -->
      <div class="absolute inset-0 z-0">
        <img src="assets/images/hero_geek_store_1773285383023.png" alt="Background" class="w-full h-full object-cover opacity-20 filter grayscale contrast-125">
        <div class="absolute inset-0 bg-gradient-to-r from-bg-main via-bg-main/80 to-transparent"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-bg-main to-transparent"></div>
        
        <!-- Geek Watermarks (Logos sutis) -->
        <div class="absolute top-20 right-20 opacity-5 pointer-events-none rotate-12 scale-150">
           <span class="text-8xl font-black italic tracking-tighter">ONE PIECE</span>
        </div>
        <div class="absolute bottom-40 right-40 opacity-5 pointer-events-none -rotate-6 scale-125">
           <span class="text-8xl font-black italic tracking-tighter">STAR WARS</span>
        </div>
        <div class="absolute top-1/2 right-1/4 opacity-5 pointer-events-none rotate-45 scale-150">
           <span class="text-6xl font-black italic tracking-tighter">NARUTO</span>
        </div>
      </div>

      <!-- Content -->
      <div class="section-container relative z-10 w-full">
        <div class="max-w-3xl space-y-8">
          <div class="inline-flex items-center gap-3 px-4 py-2 bg-primary/20 border border-primary/30 text-primary rounded-2xl text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] anim-fade-in shadow-[0_0_15px_rgba(185,28,28,0.2)]">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Sua jornada épica começa aqui
          </div>

          <h1 class="text-6xl sm:text-8xl md:text-[9rem] font-black text-white leading-[0.8] tracking-tighter uppercase italic anim-slide-up py-6">
            Domine o seu <br> 
            <span class="text-primary drop-shadow-[0_0_20px_rgba(185,28,28,0.5)]">Multiverso</span>
          </h1>

          <p class="text-lg md:text-2xl text-white/60 max-w-xl leading-relaxed font-medium anim-fade-in-delay">
            A boutique definitiva para <span class="text-white">colecionadores de elite</span>. Camisas premium, 3D sob medida e TCG raro.
          </p>

          <div class="flex flex-col sm:flex-row gap-6 pt-8 anim-fade-in-delay-2">
            <a routerLink="/catalogo" class="btn-primary group shadow-[0_20px_40px_-15px_rgba(185,28,28,0.4)]">
              Explorar Catálogo
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a routerLink="/encomendas" class="btn-secondary">Projetos Customizados</a>
          </div>

          <!-- Trust Badges / Big Player Info -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/5 anim-fade-in-delay-3 group">
            <div class="space-y-1">
              <p class="text-[10px] font-black uppercase tracking-widest text-primary">Logística</p>
              <p class="text-xs font-bold text-white/50">Envio apenas dentro de Boa Vista - RR 📦</p>
            </div>
            <div class="space-y-1">
              <p class="text-[10px] font-black uppercase tracking-widest text-primary">Pagamento</p>
              <p class="text-xs font-bold text-white/50">Até 12x no Cartão 💳</p>
            </div>
            <div class="space-y-1">
              <p class="text-[10px] font-black uppercase tracking-widest text-primary">Qualidade</p>
              <p class="text-xs font-bold text-white/50">Hokage Approved 🍥</p>
            </div>
            <div class="space-y-1 relative">
              <p class="text-[10px] font-black uppercase tracking-widest text-primary">Suporte</p>
              <p class="text-xs font-bold text-white/50">Jedi Knight Care ✨</p>
              
              <!-- Easter Egg Pokemon (Gengar espiando) -->
              <div class="absolute -top-10 -right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-1000">
                  <img src="https://static.wikia.nocookie.net/pokemon/images/c/c6/094Gengar.png" alt="Easter Egg" class="w-12 h-12 grayscale">
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side Visual (Optional / Floating items) -->
      <div class="hidden xl:block absolute right-0 top-0 bottom-0 w-1/3 overflow-hidden pointer-events-none">
          <div class="absolute top-1/4 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
      </div>
      
      <!-- Pikachu Silhouette Easter Egg -->
      <div class="absolute bottom-10 right-10 opacity-5 hover:opacity-100 transition-opacity duration-1000 cursor-pointer pointer-events-auto">
          <svg viewBox="0 0 24 24" class="w-8 h-8 fill-white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/></svg>
      </div>
    </section>
  `,
  styles: [`
    .anim-slide-up { animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1); }
    .anim-fade-in { animation: fadeIn 1s ease-out; }
    .anim-fade-in-delay { animation: fadeIn 1s ease-out 0.3s backwards; }
    .anim-fade-in-delay-2 { animation: fadeIn 1s ease-out 0.6s backwards; }
    .anim-fade-in-delay-3 { animation: fadeIn 1s ease-out 0.9s backwards; }

    @keyframes slideUp {
      from { transform: translateY(50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class StoreHeroComponent {}
