import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-form',
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contato" class="py-24 bg-bg-main relative overflow-hidden">
      <!-- Background Decor -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[200px] pointer-events-none"></div>

      <div class="section-container relative z-10">
        <div class="glass-card overflow-hidden shadow-2xl border-white/5 rounded-[4rem]">
          <div class="grid lg:grid-cols-2">
            <!-- Form Info -->
            <div class="bg-primary p-16 text-white flex flex-col justify-between relative overflow-hidden">
              <!-- Watermark -->
              <div class="absolute -bottom-20 -left-20 opacity-10 pointer-events-none rotate-12 select-none">
                  <span class="text-[15vw] font-black italic">GEEK</span>
              </div>

              <div class="space-y-10 relative z-10">
                <div class="space-y-4">
                    <span class="text-[10px] font-black uppercase tracking-[0.4em] text-white/60">Contato Direto</span>
                    <h2 class="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">START <br> <span class="bg-white text-primary px-4 py-1 inline-block mt-2 tracking-tighter">3DIMENSAO</span></h2>
                </div>
                
                <p class="text-white/80 text-xl font-medium leading-relaxed max-w-sm">
                  Nossos mestres artesãos estão prontos para materializar sua visão. Transmissão segura e rápida.
                </p>
                
                <div class="space-y-8 pt-6">
                  <div class="flex items-center gap-6 group">
                    <div class="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-500">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-[10px] font-black uppercase tracking-widest text-white/50">WhatsApp Tech Support</span>
                        <span class="text-2xl font-black italic tracking-tighter">(95) 98440-1309</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-6 group">
                    <div class="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-500">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-[10px] font-black uppercase tracking-widest text-white/50">Tempo de Resposta</span>
                        <span class="text-2xl font-black italic tracking-tighter">Instantâneo</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="pt-12 border-t border-white/10 italic text-xs font-black uppercase tracking-[0.2em] text-white/40 relative z-10">
                // O limite é sua imaginação.
              </div>
            </div>

            <!-- Form -->
            <div class="p-16 bg-[#0A0A0A]">
              <form (ngSubmit)="onSubmit()" #orderForm="ngForm" class="space-y-8">
                <div class="grid md:grid-cols-2 gap-8">
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Operador / Nome</label>
                      <input type="text" name="name" [(ngModel)]="formData.name" required
                             class="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-white font-bold"
                             placeholder="Seu nome">
                    </div>
    
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Frequência / WhatsApp</label>
                      <input type="text" name="whatsapp" [(ngModel)]="formData.whatsapp" required
                             class="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-white font-bold"
                             placeholder="(95) XXXXX-XXXX">
                    </div>
                </div>

                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Manifesto do Projeto</label>
                  <textarea name="description" [(ngModel)]="formData.description" required rows="4"
                         class="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-white font-bold"
                         placeholder="O que vamos materializar hoje?"></textarea>
                </div>

                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Coordenadas / Referência</label>
                  <input type="text" name="reference" [(ngModel)]="formData.reference"
                         class="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-white font-bold"
                         placeholder="Link do modelo ou imagem">
                </div>

                <button type="submit" [disabled]="!orderForm.form.valid"
                        class="btn-primary w-full py-6 text-lg shadow-[0_20px_40px_-10px_rgba(185,28,28,0.4)] disabled:opacity-20 disabled:grayscale">
                  Transmitir Orçamento
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class OrderFormComponent {
  formData = {
    name: '',
    whatsapp: '',
    description: '',
    reference: ''
  };

  onSubmit() {
    const message = `Olá, gostaria de solicitar um orçamento para um projeto 3D.\n\n*Nome:* ${this.formData.name}\n*WhatsApp:* ${this.formData.whatsapp}\n*Descrição:* ${this.formData.description}\n*Referência:* ${this.formData.reference}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5595984401309?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }
}
