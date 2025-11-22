import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubscriptionItemComponent } from '../../components/subscription-item/subscription-item';
import { SubscriptionModal } from '../../components/subscription-modal/subscription-modal';
import { PaginationComponent } from '../../components/pagination/pagination';
import { DeleteConfirmationModalComponent } from '../../components/delete-confirmation-modal/delete-confirmation-modal';
import { subscriptionsState } from '../../shared-state';

@Component({
  selector: 'app-suscriptions',
  standalone: true,
  imports: [CommonModule, SubscriptionItemComponent, SubscriptionModal, PaginationComponent, DeleteConfirmationModalComponent],
  templateUrl: './suscriptions.html',
  styleUrls: ['./suscriptions.css'],
})
export class Suscriptions {

  subscriptions = subscriptionsState;
  isModalOpen = signal(false);
  selectedSubscription = signal<any | null>(null);

  // Modal de eliminación
  isDeleteModalOpen = signal(false);
  subscriptionToDelete = signal<any | null>(null);

  // Paginación
  currentPage = signal(1);
  itemsPerPage = 5;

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

  // Stats computados
  totalMonthly = computed(() =>
    this.subscriptions().reduce((acc, s) => acc + s.price, 0)
  );

  totalSubscriptions = computed(() => this.subscriptions().length);

  // Próxima renovación (la más cercana)
  nextRenewal = computed(() => {
    const subs = this.subscriptions();
    if (subs.length === 0) return null;

    const sortedByDate = [...subs].sort((a, b) => {
      const dateA = new Date(a.renewalDate || a.paymentDate || '').getTime();
      const dateB = new Date(b.renewalDate || b.paymentDate || '').getTime();
      return dateA - dateB;
    });

    return sortedByDate[0] || null;
  });

  // Calcular días hasta la próxima renovación
  daysUntilNextRenewal = computed(() => {
    const next = this.nextRenewal();
    if (!next) return null;

    const renewalDate = new Date(next.renewalDate || next.paymentDate || '');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    renewalDate.setHours(0, 0, 0, 0);

    const timeDiff = renewalDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return daysDiff > 0 ? daysDiff : 0;
  });

  // Computed properties para paginación
  totalPages = computed(() =>
    Math.ceil(this.subscriptions().length / this.itemsPerPage)
  );

  paginatedSubscriptions = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.subscriptions().slice(start, end);
  });

  // Métodos de paginación
  goToFirstPage() {
    this.currentPage.set(1);
  }

  goToPreviousPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(page => page - 1);
    }
  }

  goToNextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(page => page + 1);
    }
  }

  goToLastPage() {
    this.currentPage.set(this.totalPages());
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  onEdit(id: number) {
    const sub = this.subscriptions().find(s => s.id === id);
    if (!sub) return;
    this.selectedSubscription.set({...sub});
    this.isModalOpen.set(true);
  }

  onDelete(id: number) {
    const subscription = this.subscriptions().find(s => s.id === id);
    if (subscription) {
      this.subscriptionToDelete.set(subscription);
      this.isDeleteModalOpen.set(true);
    }
  }

  confirmDelete() {
    const idToDelete = this.subscriptionToDelete()?.id;
    if (idToDelete) {
      this.subscriptions.update(list => list.filter(s => s.id !== idToDelete));
      // Si la página actual queda sin items, ir a la página anterior
      if (this.paginatedSubscriptions().length === 0 && this.currentPage() > 1) {
        this.currentPage.update(page => page - 1);
      }
    }
    this.closeDeleteModal();
  }

  closeDeleteModal() {
    this.isDeleteModalOpen.set(false);
    this.subscriptionToDelete.set(null);
  }

}
