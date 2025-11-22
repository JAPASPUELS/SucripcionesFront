import { signal } from '@angular/core';

// Signal global compartido para las suscripciones
export const subscriptionsState = signal<any[]>([]);
