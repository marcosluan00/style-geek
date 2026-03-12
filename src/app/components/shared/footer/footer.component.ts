import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-bg-main pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <!-- Background Decor -->
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div class="section-container relative z-10">
        <div class="grid md:grid-cols-4 gap-16 mb-20">
          <div class="col-span-2 space-y-8">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-2xl italic tracking-tighter shadow-[0_10px_30px_rgba(185,28,28,0.5)]">
                S
              </div>
              <span class="text-2xl font-black tracking-tighter text-white italic uppercase italic">Style<span class="text-primary italic">.</span>Geek</span>
            </div>
            <p class="text-white/40 max-w-sm leading-relaxed font-medium text-lg">
              A boutique definitiva da cultura geek e manufatura aditiva. Boa Vista - RR para o multiverso.
            </p>
          </div>
          
          <div class="space-y-8">
            <h4 class="font-black text-white uppercase tracking-[0.3em] text-[10px] text-primary">Terminal / Links</h4>
            <ul class="space-y-5 text-white/40 text-xs font-black uppercase tracking-widest">
              <li><a routerLink="/" class="hover:text-primary transition-all hover:translate-x-2 inline-block">Loja Principal</a></li>
              <li><a routerLink="/encomendas" class="hover:text-primary transition-all hover:translate-x-2 inline-block">Protocolo 3D</a></li>
              <li><a href="https://wa.me/5595991429328" target="_blank" class="hover:text-primary transition-all hover:translate-x-2 inline-block">Catálogo Alpha</a></li>
            </ul>
          </div>

          <div class="space-y-8">
            <h4 class="font-black text-white uppercase tracking-[0.3em] text-[10px] text-primary">Coordenadas / Contato</h4>
            <ul class="space-y-5 text-white/40 text-xs font-black uppercase tracking-widest">
              <li class="flex flex-col gap-4 group">
                <div class="flex items-center gap-4">
                  <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                  </div>
                  <div class="leading-none">
                    <span class="text-[10px] text-primary uppercase tracking-widest block mb-1">Loja</span>
                    (95) 99142-9328
                  </div>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                  </div>
                  <div class="leading-none">
                    <span class="text-[10px] text-primary uppercase tracking-widest block mb-1">3dimensao</span>
                    (95) 98440-1309
                  </div>
                </div>
              </li>
              <li class="flex items-center gap-4 group">
                <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
                Boa Vista - Roraima
              </li>
            </ul>
          </div>
        </div>

        <div class="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">
          <p>© 2024 STYLE.GEEK — OPERAÇÃO PREMIUM EM CURSO</p>
          <div class="flex gap-12">
            <a href="#" class="hover:text-primary transition-colors">Instagram</a>
            <a href="#" class="hover:text-primary transition-colors">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent {}
