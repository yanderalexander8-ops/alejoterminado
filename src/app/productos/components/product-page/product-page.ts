import { Component } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-product-page',
  standalone: false,
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPageComponent {
  constructor(public productoService: ProductoService) {}

  get productos(): Producto[] {
    return this.productoService.getProductos();
  }

  eliminar(id: number): void {
    this.productoService.eliminarProducto(id);
  }
}