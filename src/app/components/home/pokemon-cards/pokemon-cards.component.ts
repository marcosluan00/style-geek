import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pokemon-cards',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 bg-bg-main relative overflow-hidden">
      <!-- Watermark background -->
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center select-none">
          <span class="text-[20vw] font-black italic">POKÉMON</span>
      </div>

      <div class="section-container relative z-10">
        <div class="flex flex-col md:flex-row items-center gap-20">
          <div class="flex-1 space-y-8">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(185,28,28,0.2)]">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Colecionáveis TCG Raros
            </div>
            
            <h2 class="text-5xl md:text-7xl font-black text-white leading-tight italic uppercase tracking-tighter">
              DOMINE AS <br> 
              <span class="text-primary drop-shadow-[0_0_10px_rgba(185,28,28,0.4)]">COLEÇÕES</span> LENDÁRIAS
            </h2>
            
            <div class="space-y-4">
               <div class="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors group cursor-default">
                  <div class="w-12 h-12 rounded-xl bg-black border border-white/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">⚡</div>
                  <div class="flex-grow">
                      <h3 class="text-white font-black uppercase tracking-widest text-sm">Raio Preto</h3>
                      <p class="text-white/40 text-xs">Exclusividade Style.Geek</p>
                  </div>
               </div>
               <div class="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors group cursor-default">
                  <div class="w-12 h-12 rounded-xl bg-black border border-white/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🔥</div>
                  <div class="flex-grow">
                      <h3 class="text-white font-black uppercase tracking-widest text-sm">Fogo Branco</h3>
                      <p class="text-white/40 text-xs">Poder Incomparável</p>
                  </div>
               </div>
               <div class="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors group cursor-default">
                  <div class="w-12 h-12 rounded-xl bg-black border border-white/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🧬</div>
                  <div class="flex-grow">
                      <h3 class="text-white font-black uppercase tracking-widest text-sm">Mega Evolução</h3>
                      <p class="text-white/40 text-xs">O Próximo Nível</p>
                  </div>
               </div>
            </div>

            <div class="pt-6">
              <a href="https://wa.me/5595991429328" target="_blank" class="btn-primary">Ver Estoque no WhatsApp</a>
            </div>
          </div>
          
          <div class="flex-1 relative group w-full max-w-md mx-auto aspect-square">
            <!-- Main visual card stack -->
            <div class="absolute inset-0 bg-gradient-to-br from-primary to-black rounded-[3rem] p-8 shadow-2xl rotate-[-6deg] group-hover:rotate-0 transition-transform duration-700 overflow-hidden border border-white/10">
                <div class="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                <div class="relative h-full flex flex-col justify-end gap-2">
                    <span class="text-[10px] font-black text-primary uppercase tracking-[0.5em]">Lendário</span>
                    <h3 class="text-4xl font-black text-white uppercase italic tracking-tighter">MEWTWO EX</h3>
                </div>
            </div>

            <!-- Easter Egg Peek -->
             <div class="absolute -top-12 right-0 w-24 h-24 opacity-0 group-hover:opacity-40 transition-all duration-1000 translate-y-8 group-hover:translate-y-0 pointer-events-none">
                 <img src="https://assets.pokemon.com/assets/cms2/img/pokedex/full/092.png" alt="Gastly" class="w-full h-full object-contain filter invert opacity-50">
             </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class PokemonCardsComponent {}
