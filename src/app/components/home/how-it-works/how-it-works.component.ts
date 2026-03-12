import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-how-it-works',
  imports: [CommonModule],
  template: `
    <section id="como-funciona" class="bg-bg-main py-24 relative overflow-hidden">
      <!-- Decor -->
      <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>

      <div class="section-container relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/40 rounded-lg text-[10px] font-black uppercase tracking-widest">
            Protocolo de Operação
          </div>
          <h2 class="text-4xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">
            ENGENHARIA <span class="text-primary italic">3DIMENSAO</span>
          </h2>
          <p class="text-white/40 text-lg font-medium">Do esboço digital ao artefato físico. Precisão em cada atomo.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-12">
          <!-- Step 1 -->
          <div class="card-soft group hover:-translate-y-4 transition-all duration-700 bg-bg-card/40 backdrop-blur-3xl border-white/5 hover:border-primary/40 rounded-[3rem] p-10">
            <div class="w-20 h-20 bg-black border border-white/10 rounded-[2rem] flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-2xl group-hover:shadow-primary/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 class="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">1. Conceito</h3>
            <p class="text-white/40 leading-relaxed font-medium">
              Envio de referências, arquivos STL ou esboços manuais. Analisamos a viabilidade estrutural do seu multiverso.
            </p>
          </div>

          <!-- Step 2 -->
          <div class="card-soft group hover:-translate-y-4 transition-all duration-700 bg-bg-card/40 backdrop-blur-3xl border-white/5 hover:border-primary/40 rounded-[3rem] p-10 md:translate-y-12">
            <div class="w-20 h-20 bg-black border border-white/10 rounded-[2rem] flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-2xl group-hover:shadow-primary/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 class="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">2. Síntese</h3>
            <p class="text-white/40 leading-relaxed font-medium">
              Refinamento de malhas 3D e otimização para manufatura aditiva. Garantimos zero falhas na estrutura molecular.
            </p>
          </div>

          <!-- Step 3 -->
          <div class="card-soft group hover:-translate-y-4 transition-all duration-700 bg-bg-card/40 backdrop-blur-3xl border-white/5 hover:border-primary/40 rounded-[3rem] p-10">
            <div class="w-20 h-20 bg-black border border-white/10 rounded-[2rem] flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-2xl group-hover:shadow-primary/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 class="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">3. Manufatura</h3>
            <p class="text-white/40 leading-relaxed font-medium">
              Impressão premium e acabamento técnico. Sua peça é materializada e entregue em sua base em Boa Vista.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class HowItWorksComponent {}
