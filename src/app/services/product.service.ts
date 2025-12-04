import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { delay, map, Observable } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  rating: number;
}

interface ApiResponse {
  products: Product[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient)
  private apiurl = "https://dummyjson.com/products/category/smartphones"

 getSmartphones() {
  return this.http.get<ApiResponse>(this.apiurl).pipe(
    delay(10000),  // waits 2 seconds before continuing
    map(response => response.products)
  );
}


}
