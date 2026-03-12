import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-store-categories',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-16 bg-[#050505] overflow-hidden relative">
      <div class="absolute inset-0 opacity-[0.05] pointer-events-none overflow-hidden">
          <div class="flex whitespace-nowrap animate-marquee py-2">
              <span class="text-4xl font-black italic text-white mx-8 uppercase">Action Figures</span>
              <span class="text-4xl font-black italic text-white mx-8 uppercase">Anime Clothing</span>
              <span class="text-4xl font-black italic text-white mx-8 uppercase">Pokemon TCG</span>
              <span class="text-4xl font-black italic text-white mx-8 uppercase">3D Models</span>
          </div>
      </div>

      <div class="section-container relative z-10">
        <div class="flex gap-10 md:gap-16 overflow-x-auto pb-6 scroll-hide no-scrollbar items-center justify-start md:justify-center">
          @for (cat of categories; track cat.name) {
            <div class="flex flex-col items-center gap-5 group cursor-pointer min-w-[120px]">
              <div class="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] p-1 bg-gradient-to-br from-primary/40 to-transparent group-hover:from-primary transition-all duration-700 rotate-3 group-hover:rotate-0 shadow-2xl">
                <div class="w-full h-full rounded-[2.3rem] overflow-hidden bg-black border border-white/5 relative">
                  <img [src]="cat.icon" [alt]="cat.name" class="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700 grayscale group-hover:grayscale-0">
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                </div>
              </div>
              <span class="text-[10px] md:text-xs font-black text-white/40 group-hover:text-primary uppercase tracking-[0.3em] text-center transition-colors">
                  {{ cat.name }}
              </span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .scroll-hide::-webkit-scrollbar {
      display: none;
    }
    .scroll-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `]
})
export class StoreCategoriesComponent {
  categories = [
    { name: 'Action Figures', icon: 'assets/images/cat_action_figures_1773285491150.png' },
    { name: 'Quadros', icon: 'assets/images/cat_custom_projects_1773285627334.png' },
    { name: 'Canecas', icon: 'assets/images/cat_keychains_1773285577339.png' },
    { name: 'Camisas', icon: 'assets/images/hero_geek_store_1773285383023.png' },
    { name: 'Shorts', icon: 'assets/images/test_wizard_1773285946916.png' },
    { name: 'Acessórios', icon: 'assets/images/cat_corporate_1773285590904.png' }
  ];
}
