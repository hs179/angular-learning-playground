import { Injectable, signal, computed } from '@angular/core';

// Define a simple interface for our menu items
export interface AddOn {
  id: string;
  name: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class CoffeeStateService {
  // 1. STATIC DATA (The Menu)
  readonly BASE_PRICE = 5.00;
  readonly AVAILABLE_ADDONS: AddOn[] = [
    { id: 'milk', name: 'Almond Milk', price: 1.50 },
    { id: 'shot', name: 'Double Shot', price: 2.00 },
    { id: 'syrup', name: 'Caramel Syrup', price: 0.50 }
  ];

  // 2. WRITABLE SIGNALS (The "Sources of Truth")
  // Stores how many cups the user wants
  quantity = signal<number>(1);
  
  // Stores which add-ons are currently active (using a Set for uniqueness)
  selectedAddOns = signal<Set<string>>(new Set());

  // 3. COMPUTED SIGNALS (The "Derived State")
  // This automatically recalculates whenever 'quantity' or 'selectedAddOns' changes.
  totalPrice = computed(() => {
    const qty = this.quantity();
    const currentAddOns = this.selectedAddOns();

    // Calculate add-on cost
    let addOnCost = 0;
    this.AVAILABLE_ADDONS.forEach(item => {
      if (currentAddOns.has(item.id)) {
        addOnCost += item.price;
      }
    });

    // Final formula
    return (this.BASE_PRICE + addOnCost) * qty;
  });

  // A summary string for the UI
  orderSummary = computed(() => {
    const qty = this.quantity();
    const count = this.selectedAddOns().size;
    return `${qty} Coffee(s) with ${count} extra(s)`;
  });

  // 4. METHODS (State modifiers)
  
  updateQuantity(delta: number) {
    this.quantity.update(current => {
      const newVal = current + delta;
      // Prevent going below 1
      return newVal < 1 ? 1 : newVal;
    });
  }

  toggleAddOn(addOnId: string) {
    this.selectedAddOns.update(currentSet => {
      // We must create a new Set to ensure immutability principles 
      // (though Signals can handle mutation, new references are cleaner)
      const newSet = new Set(currentSet);
      if (newSet.has(addOnId)) {
        newSet.delete(addOnId);
      } else {
        newSet.add(addOnId);
      }
      return newSet;
    });
  }
  
  // Helper to check if something is selected (for UI styling)
  isSelected(addOnId: string): boolean {
    return this.selectedAddOns().has(addOnId);
  }
}