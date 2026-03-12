import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  template: `
    <section class="relative w-full h-[650px] overflow-hidden bg-bg-main flex items-center pt-32">
      <!-- Background Elements -->
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-r from-bg-main via-bg-main/60 to-transparent"></div>
        <!-- 3D Watermarks -->
        <div class="absolute top-1/4 right-1/4 opacity-[0.03] pointer-events-none rotate-12 scale-150 flex flex-col items-center">
           <svg xmlns="http://www.w3.org/2000/svg" class="w-64 h-64" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2 1m0 0l-2-1m2 1v2.5M4 7l2-1M4 7l2 1M4 7v2.5M10 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
           </svg>
           <span class="text-4xl font-black mt-4 uppercase tracking-tighter">3DIMENSAO</span>
        </div>
      </div>

      <div class="section-container relative z-10 w-full flex flex-col md:flex-row items-center gap-20">
        <!-- Content -->
        <div class="flex-1 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <a href="https://www.instagram.com/3dimensao_rr/" target="_blank" class="inline-flex items-center gap-3 px-4 py-2 bg-primary/20 border border-primary/30 text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(185,28,28,0.2)] hover:bg-primary/40 hover:-translate-y-1 transition-all duration-300">
            <span class="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(185,28,28,1)]"></span>
            &#64;3dimensao_rr
          </a>
          
          <h1 class="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter text-white italic uppercase">
            Sua <span class="text-primary drop-shadow-[0_0_15px_rgba(185,28,28,0.4)]">Imaginação</span> em Cubo
          </h1>
          
          <p class="text-xl text-white/60 max-w-xl leading-relaxed font-medium">
             De action figures customizadas a protótipos industriais. Transformamos arquivos digitais em realidade física com precisão milimétrica.
          </p>
          
          <div class="flex flex-col sm:flex-row items-center gap-6">
            <a href="#contato" class="btn-primary w-full sm:w-auto">
              Iniciar Orçamento
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </a>
            <div class="flex items-center gap-4 py-2 px-6 border border-white/5 rounded-2xl bg-white/5">
                <span class="text-primary font-black text-2xl">1.2k+</span>
                <span class="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-none">Peças <br> Entregues</span>
            </div>
          </div>
        </div>

        <!-- Decorative UI element (Easter Egg) -->
        <div class="hidden md:block flex-1 relative h-[500px]">
           <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-[3rem] blur-3xl animate-pulse"></div>
           <div class="relative z-10 w-full h-full border border-white/10 rounded-[4rem] bg-bg-card/50 backdrop-blur-3xl p-12 overflow-hidden group">
               <div class="h-full flex flex-col justify-center gap-6">
                  <div class="w-16 h-1 w-full bg-gradient-to-r from-primary to-transparent opacity-50"></div>
                  <div class="w-full h-px bg-white/5"></div>
                  <div class="w-full h-px bg-white/5"></div>
                  <div class="w-full h-px bg-white/5"></div>
                  <div class="w-full h-px bg-white/5 group-hover:bg-primary/20 transition-colors"></div>
                  <div class="w-full h-px bg-white/5"></div>
                  <div class="w-full h-px bg-white/5 group-hover:bg-primary/20 transition-colors"></div>
                  <div class="w-full h-px bg-white/5"></div>
               </div>
               
               <!-- Easter Egg Pokemon peek within the 3D "printer" UI -->
               <div class="absolute bottom-10 right-10 opacity-0 group-hover:opacity-10 transition-opacity duration-1000">
                   <img src="https://static.wikia.nocookie.net/pokemon/images/c/c6/094Gengar.png" alt="Gengar" class="w-16 h-16 grayscale">
               </div>
           </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .animate-bounce-slow {
      animation: bounce 3s infinite;
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
  `]
})
export class HeroComponent {
}
