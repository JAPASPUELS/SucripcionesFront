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

  // Color por categoría
  categoryColor(category: string) {
    const map: Record<string, string> = {
      Streaming: 'bg-red-500/20 text-red-700',
      Software: 'bg-blue-500/20 text-blue-700',
      Música: 'bg-green-500/20 text-green-700',
      Trabajo: 'bg-indigo-500/20 text-indigo-700',
      Otro: 'bg-slate-400/20 text-slate-700',
    };

    return map[category] || 'bg-slate-400/20 text-slate-700';
  }

  categoryBg(category: string) {
    return this.categoryColor(category).split(' ')[0];
  }
}
