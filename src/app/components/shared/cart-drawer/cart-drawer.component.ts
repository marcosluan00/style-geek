import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 z-[100] overflow-hidden">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" (click)="close.emit()"></div>

      <!-- Drawer Content -->
      <div class="absolute inset-y-0 right-0 max-w-full flex">
        <div class="w-screen max-w-md pointer-events-auto">
          <div class="h-full flex flex-col bg-bg-main shadow-2xl border-l border-white/5">
            <!-- Header -->
            <div class="px-8 py-10 flex items-center justify-between border-b border-white/5">
              <h2 class="text-3xl font-black italic uppercase tracking-tighter text-white">Seu <span class="text-primary italic">Arsenal</span></h2>
              <button (click)="close.emit()" class="p-4 bg-white/5 rounded-2xl text-white hover:bg-primary transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Items List -->
            <div class="flex-1 overflow-y-auto px-8 py-10 space-y-8 custom-scrollbar">
              <ng-container *ngIf="(cart.items$ | async) as items">
                @if (items.length === 0) {
                  <div class="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30 px-10">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <p class="text-xl font-bold italic uppercase tracking-widest">Abaixe o escudo, sua bolsa está vazia.</p>
                  </div>
                } @else {
                  @for (item of items; track item.id) {
                    <div class="flex gap-6 group">
                      <div class="w-24 h-24 bg-black rounded-3xl overflow-hidden border border-white/5 group-hover:border-primary/40 transition-all flex-shrink-0">
                        <img [src]="item.image" class="w-full h-full object-cover">
                      </div>
                      <div class="flex-1 space-y-2">
                        <div class="flex justify-between items-start">
                          <h3 class="text-lg font-black text-white italic uppercase tracking-tighter leading-none">{{ item.name }}</h3>
                          <button (click)="cart.removeFromCart(item.id)" class="text-white/20 hover:text-primary transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                        <p class="text-white/40 text-xs font-black tracking-widest uppercase italic">R$ {{ item.price.toFixed(2) }}</p>
                        
                        <div class="flex items-center gap-4 pt-4">
                          <div class="flex items-center bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                            <button (click)="cart.updateQuantity(item.id, item.quantity - 1)" class="px-4 py-2 hover:bg-primary transition-colors text-white font-black">-</button>
                            <span class="px-4 text-sm font-black text-white italic">{{ item.quantity }}</span>
                            <button (click)="cart.updateQuantity(item.id, item.quantity + 1)" class="px-4 py-2 hover:bg-primary transition-colors text-white font-black">+</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                }
              </ng-container>
            </div>

            <!-- Footer -->
            <div class="px-8 py-10 border-t border-white/5 space-y-6 bg-black/20">
              <div class="flex justify-between items-end">
                <span class="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">Subtotal Estimado</span>
                <span class="text-4xl font-black text-white italic tracking-tighter">
                  <span class="text-sm opacity-40 mr-1 italic">R$</span>{{ (cart.total$ | async)?.toFixed(2) }}
                </span>
              </div>
              
              <button (click)="checkout()" [disabled]="(cart.count$ | async) === 0"
                      class="btn-primary w-full py-6 text-lg shadow-[0_20px_40px_-15px_rgba(185,28,28,0.5)] disabled:opacity-20 disabled:grayscale transition-all duration-700">
                FINALIZAR NO WHATSAPP
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              
              <p class="text-[10px] text-center font-bold text-white/20 uppercase tracking-widest italic leading-relaxed">
                * Estoque limitado. Seu pedido será processado conforme a ordem de recebimento via chat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #B91C1C;
    }
  `]
})
export class CartDrawerComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  constructor(public cart: CartService) {}

  checkout() {
    const link = this.cart.generateWhatsAppLink();
    window.open(link, '_blank');
  }
}
