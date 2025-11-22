import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { subscriptionsState } from '../../shared-state';
import { PaginationComponent } from '../../components/pagination/pagination';

interface Renewal {
  id: number;
  name: string;
  price: number;
  category: string;
  renewalDate: string;
  daysUntil: number;
}

@Component({
  selector: 'app-pay-history',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './pay-history.html',
  styleUrl: './pay-history.css',
})
export class PayHistory {
  sortOrder = signal<'asc' | 'desc'>('asc'); // Por defecto ascendente (próximas primero)

  // Paginación
  currentPage = signal(1);
  itemsPerPage = 5;

  // Computed property para transformar suscripciones a renovaciones
  renewals = computed(() => {
    const subs = subscriptionsState();
    return subs.map(sub => ({
      id: sub.id,
      name: sub.name,
      price: sub.price,
      category: sub.category,
      renewalDate: sub.renewalDate || sub.paymentDate || '',
      daysUntil: this.calculateDaysUntil(sub.renewalDate || sub.paymentDate || ''),
    }));
  });

  // Computed property para ordenamiento
  sortedRenewals = computed(() => {
    const items = [...this.renewals()];

    if (this.sortOrder() === 'desc') {
      return items.sort((a, b) => b.daysUntil - a.daysUntil);
    } else {
      return items.sort((a, b) => a.daysUntil - b.daysUntil);
    }
  });

  // Computed properties para paginación
  totalPages = computed(() =>
    Math.ceil(this.sortedRenewals().length / this.itemsPerPage)
  );

  paginatedRenewals = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.sortedRenewals().slice(start, end);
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

  // Calcular días hasta una fecha
  private calculateDaysUntil(dateString: string): number {
    const renewalDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    renewalDate.setHours(0, 0, 0, 0);

    const timeDiff = renewalDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return daysDiff > 0 ? daysDiff : 0;
  }

  // Métodos de ordenamiento
  sortAscending() {
    this.sortOrder.set('asc');
  }

  sortDescending() {
    this.sortOrder.set('desc');
  }

  // Obtener icono por categoría
  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      Streaming: '▶️',
      Música: '🎵',
      Software: '⚙️',
      Gaming: '🎮',
      Productividad: '📊',
      Trabajo: '💼',
      Otros: '📦',
    };
    return icons[category] || '📦';
  }

  // Obtener color por categoría
  getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      Streaming: 'text-red-700',
      Música: 'text-green-700',
      Software: 'text-blue-700',
      Gaming: 'text-purple-700',
      Productividad: 'text-orange-700',
      Trabajo: 'text-indigo-700',
      Otros: 'text-slate-700',
    };
    return colors[category] || 'text-slate-700';
  }

  // Badge de estado de urgencia
  getUrgencyBadge(daysUntil: number): string {
    if (daysUntil <= 3) return 'urgente';
    if (daysUntil <= 7) return 'pronto';
    return 'normal';
  }

  getUrgencyLabel(daysUntil: number): string {
    if (daysUntil <= 3) return '🔴 Urgente';
    if (daysUntil <= 7) return '🟡 Pronto';
    return '🟢 Normal';
  }

  // Contar renovaciones urgentes (próximas 3 días)
  countUrgent(): number {
    return this.sortedRenewals().filter(r => r.daysUntil <= 3).length;
  }

  // Contar próximas (3-7 días)
  countSoon(): number {
    return this.sortedRenewals().filter(r => r.daysUntil > 3 && r.daysUntil <= 7).length;
  }

  // Calcular total a renovar
  getTotalRenewal(): number {
    return this.sortedRenewals().reduce((acc, r) => acc + r.price, 0);
  }
}
