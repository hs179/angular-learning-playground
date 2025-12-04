import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-smartphone',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './smartphone.component.html',
  styleUrl: './smartphone.component.css'
})
export class SmartphoneComponent implements OnInit{

  private route = inject(ActivatedRoute);
  
  // Signal to store the list
  productList = signal<Product[]>([]);

  ngOnInit(){
   const data = this.route.snapshot.data['phones'];

    if (data) {
      this.productList.set(data);
    }

  }



}
