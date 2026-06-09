import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app';
import { ProductosModule } from './productos/productos-module';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, ProductosModule],
  bootstrap: [AppComponent]
})
export class AppModule {}