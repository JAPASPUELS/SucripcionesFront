import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-subscription-modal',
  standalone: true,
    imports: [CommonModule, FormsModule], 
  templateUrl: './subscription-modal.html',
  styleUrls: ['./subscription-modal.css'],
})
export class SubscriptionModal implements OnChanges {

  @Input() formData: any;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  localModel: any = {};

  ngOnChanges(changes: SimpleChanges) {
    if (changes['formData']) {
      // Copiamos los datos para editar, o vaciamos para crear
      this.localModel = this.formData ? {...this.formData} : {};
    }
  }

  onClose() {
    this.close.emit();
  }

  onSave() {
    this.save.emit({...this.localModel});
  }
}
