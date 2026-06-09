import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductPageComponent } from './components/product-page/product-page';
import { ProductListComponent } from './components/product-list/product-list';
import { ProductCardComponent } from './components/product-card/product-card';
import { ProductFormComponent } from './components/product-form/product-form';

@NgModule({
  declarations: [
    ProductPageComponent,
    ProductListComponent,
    ProductCardComponent,
    ProductFormComponent
  ],
  exports: [ProductPageComponent],
  imports: [CommonModule, FormsModule]
})
export class ProductosModule {}