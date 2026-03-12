import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cta-final',
  imports: [CommonModule],
  template: `
    <section class="py-32 bg-bg-main overflow-hidden relative border-t border-white/5">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"></div>
        <div class="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2"></div>
      </div>
      
      <div class="section-container relative z-10 text-center space-y-12">
        <h2 class="text-5xl md:text-9xl font-black text-white leading-[0.8] max-w-5xl mx-auto italic uppercase tracking-tighter">
          O SEU <span class="text-primary drop-shadow-[0_0_20px_rgba(185,28,28,0.5)]">LEGADO</span> <br> COMEÇA AQUI
        </h2>
        <p class="text-white/40 text-xl md:text-2xl max-w-3xl mx-auto font-medium">
          A boutique definitiva para quem não aceita o comum. Coleções raras e manufatura de elite ao seu alcance.
        </p>
        <div class="pt-8">
          <a href="#contato" class="btn-primary inline-flex scale-125 hover:scale-150 transition-transform duration-700 !px-12 !py-6 shadow-[0_30px_60px_-15px_rgba(185,28,28,0.6)]">
            CONVOCAR ORÇAMENTO
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class CtaFinalComponent {}
