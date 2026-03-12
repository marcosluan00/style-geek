import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-budget-process',
  imports: [CommonModule],
  template: `
    <section class="py-24 bg-[#050505] relative overflow-hidden">
      <!-- Decor -->
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]"></div>

      <div class="section-container relative z-10">
        <div class="grid lg:grid-cols-2 gap-20 items-center">
          <div class="space-y-10">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/40 rounded-lg text-[10px] font-black uppercase tracking-widest">
                Workflow Eficiente
            </div>
            <h2 class="text-5xl md:text-8xl font-black text-white italic leading-[0.85] tracking-tighter uppercase mb-6">
              SUA PEÇA EM <br> 
              <span class="text-primary italic drop-shadow-[0_0_15px_rgba(185,28,28,0.4)]">3 FASES</span>
            </h2>
            <p class="text-white/40 text-xl font-medium max-w-lg leading-relaxed">
              Otimizamos cada etapa para que a única coisa épica seja o resultado final. Transparência total.
            </p>
            
            <div class="pt-6">
              <a href="#contato" class="btn-primary w-fit shadow-2xl shadow-primary/30">Lançar Projeto</a>
            </div>
          </div>

          <div class="relative">
            <div class="absolute top-0 left-10 bottom-0 w-px bg-white/5 hidden sm:block"></div>
            
            <div class="space-y-14 relative">
              <!-- Step 1 -->
              <div class="flex gap-10 group">
                <div class="shrink-0 w-20 h-20 bg-black border-2 border-primary/20 rounded-[2rem] flex items-center justify-center text-white/40 font-black text-3xl italic relative z-10 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-700 shadow-2xl group-hover:shadow-primary/40 group-hover:-rotate-12">
                  1
                </div>
                <div class="space-y-2">
                  <h4 class="text-2xl font-black text-white italic tracking-tighter uppercase group-hover:text-primary transition-colors">Transmissão</h4>
                  <p class="text-white/40 font-medium leading-relaxed">Envie suas especificações via terminal WhatsApp ou formulário criptografado.</p>
                </div>
              </div>

              <!-- Step 2 -->
              <div class="flex gap-10 group">
                <div class="shrink-0 w-20 h-20 bg-black border-2 border-primary/20 rounded-[2rem] flex items-center justify-center text-white/40 font-black text-3xl italic relative z-10 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-700 shadow-2xl group-hover:shadow-primary/40 group-hover:-rotate-12">
                  2
                </div>
                <div class="space-y-2">
                  <h4 class="text-2xl font-black text-white italic tracking-tighter uppercase group-hover:text-primary transition-colors">Cálculo</h4>
                  <p class="text-white/40 font-medium leading-relaxed">Análise de custos e estimativa de tempo para materialização do artefato.</p>
                </div>
              </div>

              <!-- Step 3 -->
              <div class="flex gap-10 group">
                <div class="shrink-0 w-20 h-20 bg-black border-2 border-primary/20 rounded-[2rem] flex items-center justify-center text-white/40 font-black text-3xl italic relative z-10 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-700 shadow-2xl group-hover:shadow-primary/40 group-hover:-rotate-12">
                  3
                </div>
                <div class="space-y-2">
                  <h4 class="text-2xl font-black text-white italic tracking-tighter uppercase group-hover:text-primary transition-colors">Materialização</h4>
                  <p class="text-white/40 font-medium leading-relaxed">Início da manufatura aditiva com inspeção de qualidade de elite.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class BudgetProcessComponent {}
