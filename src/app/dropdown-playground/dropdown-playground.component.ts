import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CloseButtonComponent } from '../close-button/close-button.component';

@Component({
  selector: 'app-dropdown-playground',
  standalone: true,
  imports: [CommonModule, FormsModule, CloseButtonComponent],
  templateUrl: './dropdown-playground.component.html',
  styleUrl: './dropdown-playground.component.css'
})
export class DropdownPlaygroundComponent {

  countries = [
    { id: 1, name: 'India' },
    { id: 2, name: 'USA' }
  ];

  states = [
    { id: 1, countryId: 1, name: 'Uttar Pradesh' },
    { id: 2, countryId: 1, name: 'Maharashtra' },
    { id: 3, countryId: 2, name: 'California' },
    { id: 4, countryId: 2, name: 'Texas' }
  ];

  cities = [
    { id: 1, stateId: 1, name: 'Noida' },
    { id: 2, stateId: 1, name: 'Agra' },
    { id: 3, stateId: 2, name: 'Mumbai' },
    { id: 4, stateId: 2, name: 'Pune' },
    { id: 5, stateId: 3, name: 'Los Angeles' },
    { id: 6, stateId: 4, name: 'Houston' }
  ];

  selectedCountry !: number;
  selectedcity!: number
  selectedState!: number
  filteredStates: any
  filteredcity: any

  countrychange() {
    this.filteredStates = this.states.filter(val => val.countryId == this.selectedCountry)
  }


  statechange() {
    this.filteredcity = this.cities.filter(item => item.stateId == this.selectedState)
  }

  citychange() {

  }
}
