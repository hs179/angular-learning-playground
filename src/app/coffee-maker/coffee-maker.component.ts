import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoffeeStateService } from '../services/coffee-state.service';

@Component({
  selector: 'app-coffee-maker',
  standalone: true,
  imports: [CommonModule], // Needed for *ngFor / @for
  template: `
    <div class="card">
      <h2>☕ Smart Coffee Brewer</h2>
      
      <!-- SECTION 1: Quantity Controls -->
      <div class="control-group">
        <button (click)="coffeeService.updateQuantity(-1)">-</button>
        <span class="quantity">{{ coffeeService.quantity() }}</span>
        <button (click)="coffeeService.updateQuantity(1)">+</button>
      </div>

      <!-- SECTION 2: Add-ons Selection -->
      <div class="addons-list">
        <p>Customize your drink:</p>
        <!-- Looping through static menu data -->
        <button 
          *ngFor="let item of coffeeService.AVAILABLE_ADDONS"
          (click)="coffeeService.toggleAddOn(item.id)"
          [class.active]="coffeeService.isSelected(item.id)"
          class="addon-btn">
          {{ item.name }} (+\${{ item.price }})
        </button>
      </div>

      <!-- SECTION 3: Real-time Results (Computed Signals) -->
      <div class="summary">
        <p class="order-text">{{ coffeeService.orderSummary() }}</p>
        <h3 class="total-price">
          Total: \${{ coffeeService.totalPrice() | number:'1.2-2' }}
        </h3>
      </div>
    </div>
  `,
  styles: [`
    .card {
      font-family: sans-serif;
      border: 1px solid #ddd;
      padding: 20px;
      border-radius: 12px;
      max-width: 350px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      margin: 20px auto;
      text-align: center;
    }
    .control-group {
      margin: 20px 0;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
    }
    .control-group button {
      padding: 5px 15px;
      font-size: 1.2rem;
      cursor: pointer;
    }
    .quantity {
      font-size: 1.5rem;
      font-weight: bold;
    }
    .addons-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 20px;
    }
    .addon-btn {
      padding: 10px;
      border: 1px solid #ccc;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .addon-btn.active {
      background-color: #d4edda;
      border-color: #28a745;
      color: #155724;
      font-weight: bold;
    }
    .summary {
      border-top: 2px dashed #eee;
      padding-top: 15px;
    }
    .total-price {
      color: #2c3e50;
      font-size: 1.8rem;
      margin: 5px 0;
    }
  `]
})
export class CoffeeMakerComponent {
  // Modern injection style
  coffeeService = inject(CoffeeStateService);
}