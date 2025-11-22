import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubscriptionItemComponent } from '../../components/subscription-item/subscription-item';
import { SubscriptionModal } from '../../components/subscription-modal/subscription-modal';

@Component({
  selector: 'app-suscriptions',
  standalone: true,
  imports: [CommonModule, SubscriptionItemComponent, SubscriptionModal],
  templateUrl: './suscriptions.html',
  styleUrls: ['./suscriptions.css'],
})
export class Suscriptions {

  subscriptions = signal<any[]>([]);
  isModalOpen = signal(false);
  selectedSubscription = signal<any | null>(null);

  // Abrir modal para crear nueva suscripción
  openCreateModal() {
    console.log('Abriendo modal');
    this.selectedSubscription.set(null);
    this.isModalOpen.set(true);
  }

  // Cerrar modal
  closeModal() {
    this.isModalOpen.set(false);
  }

  // Guardar o actualizar suscripción
  handleSave(subscription: any) {
    if (!subscription.id) {
      subscription.id = Date.now();
      this.subscriptions.update(list => [...list, subscription]);
    } else {
      this.subscriptions.update(list =>
        list.map(s => s.id === subscription.id ? subscription : s)
      );
    }
    this.closeModal();
  }

  // Métodos de ordenamiento
  sortByPriceDesc() { this.subscriptions.update(list => [...list].sort((a,b)=>b.price-a.price)); }
  sortByPriceAsc() { this.subscriptions.update(list => [...list].sort((a,b)=>a.price-b.price)); }
  sortByName() { this.subscriptions.update(list => [...list].sort((a,b)=>a.name.localeCompare(b.name))); }

  totalMonthly = computed(() =>
    this.subscriptions().reduce((acc, s) => acc + s.price, 0)
  );

  onEdit(id: number) {
    const sub = this.subscriptions().find(s => s.id === id);
    if (!sub) return;
    this.selectedSubscription.set({...sub});
    this.isModalOpen.set(true);
  }

  onDelete(id: number) {
    this.subscriptions.update(list => list.filter(s => s.id !== id));
  }

}
