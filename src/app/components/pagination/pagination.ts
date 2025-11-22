import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class PaginationComponent {
  @Input({ required: true }) currentPage!: number;
  @Input({ required: true }) totalPages!: number;
  @Input({ required: true }) totalItems!: number;
  @Input({ required: true }) itemsPerPage!: number;

  @Output() goFirst = new EventEmitter<void>();
  @Output() goPrevious = new EventEmitter<void>();
  @Output() goNext = new EventEmitter<void>();
  @Output() goLast = new EventEmitter<void>();
  @Output() goToPage = new EventEmitter<number>();

  onGoFirst() {
    this.goFirst.emit();
  }

  onGoPrevious() {
    this.goPrevious.emit();
  }

  onGoNext() {
    this.goNext.emit();
  }

  onGoLast() {
    this.goLast.emit();
  }

  onGoToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.goToPage.emit(page);
    }
  }

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }

  get canGoNext(): boolean {
    return this.currentPage < this.totalPages;
  }

  get canGoPrevious(): boolean {
    return this.currentPage > 1;
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }
}
