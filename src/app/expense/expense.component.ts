import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CloseButtonComponent } from '../close-button/close-button.component';

interface ExpenseItem {
  id: number;
  name: string;
  amount: number;
}

@Component({
  selector: 'app-expense',
  standalone: true,
  imports: [FormsModule, CommonModule, CloseButtonComponent],
  templateUrl: './expense.component.html',
  styleUrl: './expense.component.css' // Make sure this matches your file name
})
export class ExpenseComponent {

  // --- THEME LOGIC START ---
  // 1. Store the current theme class name
  currentTheme = signal<string>('theme-light');

  // 2. Define available themes for the UI loops
  availableThemes = [
    { name: 'Light', class: 'theme-light', color: '#f9f9f9' },
    { name: 'Dark',  class: 'theme-dark',  color: '#222' },
    { name: 'Ocean', class: 'theme-ocean', color: '#e0f7fa' }
  ];

  setTheme(themeClass: string) {
    this.currentTheme.set(themeClass);
  }
  // --- THEME LOGIC END ---

  expenses = signal<ExpenseItem[]>([]);

  totalCost = computed(() => {
    return this.expenses().reduce((sum, item) => sum + item.amount, 0);
  });

  itemCount = computed(() => this.expenses().length);

  inputName: string = '';
  inputAmount: number | null = null;

  addExpense() {
    if (!this.inputName || !this.inputAmount) {
      alert("Please enter a name and amount!");
      return;
    }

    const newItem: ExpenseItem = {
      id: Date.now(),
      name: this.inputName,
      amount: this.inputAmount
    };

    this.expenses.update(oldList => [...oldList, newItem]);
    this.inputName = '';
    this.inputAmount = null;
  }

  removeExpense(idToRemove: number) {
    this.expenses.update(oldList => oldList.filter(item => item.id !== idToRemove));
  }
}