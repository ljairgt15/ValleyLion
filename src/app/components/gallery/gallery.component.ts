import { Component, HostListener, Input, OnInit } from '@angular/core';
import { GALLERY_IMAGES, GalleryImage } from '../../models/gallery-data.generated';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  // Opcional: permite reutilizar el componente mostrando solo N fotos o una carpeta específica
  // Ej: <app-gallery [limit]="8" [initialCategory]="'Torneos'"></app-gallery>
  @Input() limit?: number;
  @Input() initialCategory: string = 'Todas';
  @Input() pageSize: number = 12;

  readonly allImages: ReadonlyArray<GalleryImage> = GALLERY_IMAGES;
  categories: string[] = ['Todas'];
  selectedCategory: string = 'Todas';
  filteredImages: GalleryImage[] = [];
  visibleCount: number = 12;

  // Estado del visor (Lightbox)
  selectedIndex: number | null = null;

  ngOnInit(): void {
    const uniqueCategories = Array.from(
      new Set(this.allImages.map((img) => img.category))
    );

    // Si todas están sueltas en assets/gallery sin subcarpetas, no muestra filtros innecesarios
    this.categories = uniqueCategories.length > 1
      ? ['Todas', ...uniqueCategories]
      : [];

    this.selectCategory(this.initialCategory);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    const base = category === 'Todas'
      ? [...this.allImages]
      : this.allImages.filter((img) => img.category === category);

    this.filteredImages = this.limit ? base.slice(0, this.limit) : base;
    this.visibleCount = this.limit ?? this.pageSize;
    this.selectedIndex = null;
  }

  get visibleImages(): GalleryImage[] {
    return this.filteredImages.slice(0, this.visibleCount);
  }

  get hasMore(): boolean {
    return this.visibleCount < this.filteredImages.length;
  }

  loadMore(): void {
    this.visibleCount += this.pageSize;
  }

  openLightbox(index: number): void {
    this.selectedIndex = index;
  }

  closeLightbox(): void {
    this.selectedIndex = null;
  }

  navigateLightbox(step: number, event?: Event): void {
    event?.stopPropagation();
    if (this.selectedIndex === null) return;
    const total = this.filteredImages.length;
    this.selectedIndex = (this.selectedIndex + step + total) % total;
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (this.selectedIndex === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowRight') this.navigateLightbox(1);
    if (event.key === 'ArrowLeft') this.navigateLightbox(-1);
  }

  trackByUrl(_index: number, item: GalleryImage): string {
    return item.url;
  }
}