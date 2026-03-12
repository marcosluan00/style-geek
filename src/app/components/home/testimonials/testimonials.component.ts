import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  template: `
    <section class="py-24 bg-[#050505] overflow-hidden relative">
      <div class="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center select-none rotate-3">
          <span class="text-[25vw] font-black italic">ELITE</span>
      </div>

      <div class="section-container relative z-10">
        <div class="text-center mb-16 space-y-4">
            <h2 class="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase">VOZ DA <span class="text-primary">COMUNIDADE</span></h2>
            <p class="text-white/40 font-medium">Reconhecimento de quem vive o multiverso conosco.</p>
        </div>
        
        <div class="flex flex-col md:flex-row gap-8 overflow-x-auto pb-12 snap-x scrollbar-hide">
          <!-- Testimonial 1 - Luffy -->
          <div class="bg-bg-card border border-white/5 rounded-[3rem] p-8 flex-shrink-0 w-full md:w-[500px] flex flex-col sm:flex-row gap-8 snap-center hover:border-primary/30 transition-all duration-500 group">
            <div class="w-32 h-32 shrink-0 rounded-[2rem] overflow-hidden border border-white/10 group-hover:scale-105 transition-transform">
              <img src="assets/images/hero_geek_store_1773285383023.png" alt="Luffy Avatar" class="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
            </div>
            <div class="space-y-4">
              <div class="flex text-primary">
                @for (i of [1,2,3,4,5]; track i) {
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                }
              </div>
              <p class="text-white/60 italic text-base leading-relaxed">"Aqui encontrei o One Piece! A qualidade dessas figuras é maior que minha recompensa! Gomu Gomu no Pedido!"</p>
              <div class="pt-2">
                  <p class="font-black text-white uppercase italic tracking-tighter text-lg">Monkey D. Luffy</p>
                  <p class="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Rei dos Piratas</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 2 - Vegeta -->
          <div class="bg-bg-card border border-white/5 rounded-[3rem] p-8 flex-shrink-0 w-full md:w-[500px] flex flex-col sm:flex-row gap-8 snap-center hover:border-primary/30 transition-all duration-500 group">
            <div class="w-32 h-32 shrink-0 rounded-[2rem] overflow-hidden border border-white/10 group-hover:scale-105 transition-transform">
              <img src="assets/images/test_wizard_1773285946916.png" alt="Vegeta Avatar" class="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
            </div>
            <div class="space-y-4">
              <div class="flex text-primary">
                @for (i of [1,2,3,4,5]; track i) {
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                }
              </div>
              <p class="text-white/60 italic text-base leading-relaxed">"O nível de detalhes desta peça... É MAIS DE OITO MIL!!! Finalmente algo digno de um Príncipe Saiyajin."</p>
              <div class="pt-2">
                  <p class="font-black text-white uppercase italic tracking-tighter text-lg">Príncipe Vegeta</p>
                  <p class="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Sobrevivente Saiyajin</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 3 - Naruto -->
          <div class="bg-bg-card border border-white/5 rounded-[3rem] p-8 flex-shrink-0 w-full md:w-[500px] flex flex-col sm:flex-row gap-8 snap-center hover:border-primary/30 transition-all duration-500 group">
            <div class="w-32 h-32 shrink-0 rounded-[2rem] overflow-hidden border border-white/10 group-hover:scale-105 transition-transform">
              <img src="assets/images/cat_action_figures_1773285491150.png" alt="Naruto Avatar" class="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
            </div>
            <div class="space-y-4">
              <div class="flex text-primary">
                @for (i of [1,2,3,4,5]; track i) {
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                }
              </div>
              <p class="text-white/60 italic text-base leading-relaxed">"Tô certo! Essas cartas Pokémon e action figures são o meu jeito ninja de colecionar! Dattebayo!"</p>
              <div class="pt-2">
                  <p class="font-black text-white uppercase italic tracking-tighter text-lg">Naruto Uzumaki</p>
                  <p class="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Sétimo Hokage</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class TestimonialsComponent { }
