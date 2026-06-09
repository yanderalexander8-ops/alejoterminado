import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [];
  private nextId = 1;

  getProductos(): Producto[] {
    return this.productos;
  }

  crearProducto(nombre: string, precio: number): void {
    this.productos.push({ id: this.nextId++, nombre, precio });
  }

  eliminarProducto(id: number): void {
    this.productos = this.productos.filter(p => p.id !== id);
  }

  actualizarProducto(id: number, nombre: string, precio: number): void {
    const p = this.productos.find(p => p.id === id);
    if (p) {
      p.nombre = nombre;
      p.precio = precio;
    }
  }
}