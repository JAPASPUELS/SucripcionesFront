import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // Simula si hay suscripciones; conectarás con backend luego
  hasSubscriptions = false;

  constructor(private router: Router) {}

  onManageSubscriptions() {
    this.router.navigate(['/suscriptions']);
  }

  // helper para mostrar distinto texto en el hero si hay o no suscripciones
  ctaLabel() {
    return this.hasSubscriptions ? 'Ver Todas' : 'Crear Primera Suscripción';
  }
}
