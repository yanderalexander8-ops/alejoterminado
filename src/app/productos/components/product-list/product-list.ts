import { Component } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent {
  constructor(private productoService: ProductoService) {}

  getProductos(): Producto[] {
    return this.productoService.getProductos();
  }
}