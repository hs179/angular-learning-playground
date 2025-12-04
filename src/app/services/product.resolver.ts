import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Product, ProductService } from './product.service';

export const productResolver: ResolveFn<Product[]> = (route, state) => {
  const productService = inject(ProductService);
  
  // The router waits for this API call to finish!
  return productService.getSmartphones();
};