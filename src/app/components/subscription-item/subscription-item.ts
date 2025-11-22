import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SubscriptionItem {
  id: number;
  name: string;
  price: number;
  category: string;
  payDate: string; // fecha de pago
  renewalDate: string; // próxima renovación
}

@Component({
  selector: 'app-subscription-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './subscription-item.html',
  styleUrl: './subscription-item.css',
})
export class SubscriptionItemComponent {
  @Input({ required: true }) data!: SubscriptionItem;

  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();

  emitEdit() {
    this.edit.emit(this.data.id);
  }

  emitDelete() {
    this.delete.emit(this.data.id);
  }

  // Mapa completo de categorías con colores e iconos
  getCategoryConfig(category: string) {
    const map: Record<string, { icon: string; color: string; bg: string; sideColor: string }> = {
      Streaming: {
        icon: '▶️',
        color: 'text-red-700',
        bg: 'bg-red-100',
        sideColor: 'bg-red-500',
      },
      Software: {
        icon: '⚙️',
        color: 'text-blue-700',
        bg: 'bg-blue-100',
        sideColor: 'bg-blue-500',
      },
      Música: {
        icon: '🎵',
        color: 'text-green-700',
        bg: 'bg-green-100',
        sideColor: 'bg-green-500',
      },
      Gaming: {
        icon: '🎮',
        color: 'text-purple-700',
        bg: 'bg-purple-100',
        sideColor: 'bg-purple-500',
      },
      Productividad: {
        icon: '📊',
        color: 'text-orange-700',
        bg: 'bg-orange-100',
        sideColor: 'bg-orange-500',
      },
      Trabajo: {
        icon: '💼',
        color: 'text-indigo-700',
        bg: 'bg-indigo-100',
        sideColor: 'bg-indigo-500',
      },
      Otros: {
        icon: '📦',
        color: 'text-slate-700',
        bg: 'bg-slate-100',
        sideColor: 'bg-slate-400',
      },
    };

    return map[category] || map['Otros'];
  }

  // Color por categoría (mantener para compatibilidad)
  categoryColor(category: string) {
    const config = this.getCategoryConfig(category);
    return `${config.bg} ${config.color}`;
  }

  // Fondo de la barra lateral
  categoryBg(category: string) {
    return this.getCategoryConfig(category).sideColor;
  }

  // Icono de categoría
  getCategoryIcon(category: string): string {
    return this.getCategoryConfig(category).icon;
  }

  // Clase de color para el badge
  getCategoryBadgeClass(category: string): string {
    return `${this.getCategoryConfig(category).bg} ${this.getCategoryConfig(category).color}`;
  }
}
