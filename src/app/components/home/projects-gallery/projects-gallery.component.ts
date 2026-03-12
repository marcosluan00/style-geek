import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="galeria" class="py-24 bg-bg-main relative overflow-hidden">
      <!-- Decor -->
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      
      <div class="section-container relative z-10">
        <div class="text-center space-y-4 mb-20 animate-in fade-in duration-1000">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/60 rounded-lg text-[10px] font-black uppercase tracking-widest">
            Portfolio Técnico
          </div>
          <h2 class="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter">
            PROJETOS <span class="text-primary truncate">CONCLUÍDOS</span>
          </h2>
          <p class="text-white/40 max-w-2xl mx-auto font-medium">Cada peça é um desafio de mestre superado por nossa equipe.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (project of projects; track project.id) {
            <div class="group relative aspect-square overflow-hidden rounded-3xl bg-bg-card border border-white/5 transition-all duration-500 hover:border-primary/40">
              <img [src]="project.image" [alt]="project.title" class="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">
              
              <!-- Project Info Overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span class="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2">{{ project.category }}</span>
                <h3 class="text-xl font-black text-white italic uppercase tracking-tighter">{{ project.title }}</h3>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ProjectsGalleryComponent {
  projects = [
    { id: 1, title: 'Busto Darth Vader 1:4', category: 'Colecionável 3D', image: 'assets/images/cat_action_figures_1773285491150.png' },
    { id: 2, title: 'Diorama Elden Ring', category: 'Cenário', image: 'assets/images/cat_custom_projects_1773285627334.png' },
    { id: 3, title: 'Chaveiro Corporativo Tech', category: 'Brinde Industrial', image: 'assets/images/cat_corporate_1773285590904.png' },
    { id: 4, title: 'Estátua Luffy Gear 5', category: 'Anime Figure', image: 'assets/images/hero_geek_store_1773285383023.png' },
    { id: 5, title: 'Suporte Headset Gamer', category: 'Acessório Setup', image: 'assets/images/cat_keychains_1773285577339.png' },
    { id: 6, title: 'Action Figure Custom', category: 'Personalizado', image: 'assets/images/test_wizard_1773285946916.png' }
  ];
}
