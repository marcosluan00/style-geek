import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  total$ = this.items$.pipe(
    map(items => items.reduce((acc, item) => acc + (item.price * item.quantity), 0))
  );

  count$ = this.items$.pipe(
    map(items => items.reduce((acc, item) => acc + item.quantity, 0))
  );

  addToCart(product: any) {
    const currentItems = this.itemsSubject.value;
    const existingItem = currentItems.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
      this.itemsSubject.next([...currentItems]);
    } else {
      const newItem: CartItem = {
        id: product.id || Math.random().toString(36).substr(2, 9),
        name: product.name,
        price: typeof product.price === 'string' ? parseFloat(product.price.replace(',', '.')) : product.price,
        image: product.image,
        quantity: 1
      };
      this.itemsSubject.next([...currentItems, newItem]);
    }
  }

  removeFromCart(productId: string | number) {
    const currentItems = this.itemsSubject.value;
    const updatedItems = currentItems.filter(item => item.id !== productId);
    this.itemsSubject.next(updatedItems);
  }

  updateQuantity(productId: string | number, quantity: number) {
    const currentItems = this.itemsSubject.value;
    const item = currentItems.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeFromCart(productId);
      } else {
        this.itemsSubject.next([...currentItems]);
      }
    }
  }

  clearCart() {
    this.itemsSubject.next([]);
  }

  generateWhatsAppLink() {
    const items = this.itemsSubject.value;
    const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    let message = `🛒 *Novo Pedido - Style.Geek*%0A%0A`;
    items.forEach(item => {
      message += `• ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}%0A`;
    });
    message += `%0A💰 *Total: R$ ${total.toFixed(2)}*%0A%0A🛑 _Por favor, confirme a disponibilidade para travar o estoque._`;
    
    return `https://wa.me/5595991429328?text=${message}`;
  }
}
