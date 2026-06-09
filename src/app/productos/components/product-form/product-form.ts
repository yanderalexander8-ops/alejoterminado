import { Component, ChangeDetectorRef } from '@angular/core';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-product-form',
  standalone: false,
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent {
  nombre: string = '';
  precio: number | null = null;

  constructor(
    private productoService: ProductoService,
    private cdr: ChangeDetectorRef
  ) {}

  get formValido(): boolean {
    return this.nombre.trim() !== '' && this.precio !== null && this.precio > 0;
  }

  crear(): void {
    if (!this.formValido) return;
    this.productoService.crearProducto(this.nombre, this.precio!);
    this.nombre = '';
    this.precio = null;
    this.cdr.detectChanges();
  }
}