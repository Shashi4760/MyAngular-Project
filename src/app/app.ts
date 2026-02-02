import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Product } from './services/product';

@Component({
  selector: 'app-root',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MyProject');
  constructor(private product:Product){
    console.log("Here..............");
    this.product.getProductList();
    console.log(product);
  }
  
}
