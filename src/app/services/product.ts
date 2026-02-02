import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


export interface User {
  id: number;
  name: string;
  email: string;
}
@Injectable({
  providedIn: 'root',
})
export class Product {
  private url="https://dummyjson.com/products";
 constructor(private http: HttpClient) {}
 
  getProductList(){
    
    
    return this.http.get(this.url);
   
    
  }

}
