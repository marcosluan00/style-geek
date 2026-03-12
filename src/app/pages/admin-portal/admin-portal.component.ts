import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-portal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-bg-main pt-32 pb-20">
      <div class="section-container">
        <div class="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div class="space-y-4">
                <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest">
                    Acesso Restrito / Nível 5
                </div>
                <h1 class="text-5xl md:text-8xl font-black text-white italic uppercase tracking-tighter">PORTAL DO <br> <span class="text-primary truncate">VENDEDOR</span></h1>
            </div>
            <div class="flex gap-4">
                <button class="px-8 py-4 bg-white/5 border border-white/10 text-white font-black uppercase italic tracking-tighter hover:bg-white hover:text-black transition-all">Sincronizar Estoque</button>
                <button class="px-8 py-4 bg-primary text-white font-black uppercase italic tracking-tighter shadow-2xl shadow-primary/40 hover:scale-105 transition-all">Novo Produto +</button>
            </div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            <!-- Stats -->
            <div class="bg-bg-card border border-white/5 p-10 rounded-[3rem] space-y-2">
                <span class="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Vendas / Mês</span>
                <p class="text-4xl font-black text-white italic">R$ 12.450,00</p>
            </div>
            <div class="bg-bg-card border border-white/5 p-10 rounded-[3rem] space-y-2">
                <span class="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Produtos Ativos</span>
                <p class="text-4xl font-black text-white italic">142 Itens</p>
            </div>
            <div class="bg-bg-card border border-white/5 p-10 rounded-[3rem] space-y-2">
                <span class="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Encomendas 3D</span>
                <p class="text-4xl font-black text-primary italic">08 Ativas</p>
            </div>
        </div>

        <div class="mt-16 bg-bg-card border border-white/5 rounded-[4rem] overflow-hidden">
            <div class="p-10 border-b border-white/5 flex justify-between items-center">
                <h3 class="text-xl font-black text-white uppercase italic tracking-tighter">Gestão de Inventário</h3>
                <div class="flex gap-2">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
            </div>
            <div class="p-10">
                <div class="space-y-6">
                    @for (i of [1,2,3]; track i) {
                        <div class="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group">
                            <div class="flex items-center gap-6">
                                <div class="w-16 h-16 bg-black rounded-xl border border-white/10 overflow-hidden">
                                    <img src="assets/images/cat_action_figures_1773285491150.png" class="w-full h-full object-cover">
                                </div>
                                <div>
                                    <h4 class="text-white font-black uppercase italic tracking-tighter group-hover:text-primary transition-colors">Action Figure Custom #00{{i}}</h4>
                                    <p class="text-white/20 text-xs font-bold uppercase tracking-widest">Categoria: Colecionáveis</p>
                                </div>
                            </div>
                            <div class="flex gap-4">
                                <button class="text-white/40 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest">Editar</button>
                                <button class="text-primary/40 hover:text-primary transition-colors uppercase text-[10px] font-black tracking-widest">Excluir</button>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AdminPortalComponent { }
