import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-close-button',
  standalone: true,
  template: `
    <button class="close-btn" (click)="closeComponent()" title="Close">
      ✕
    </button>
  `,
  styles: [`
    .close-btn {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 48px;
  height: 48px;
  border: none;
  background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.1);
  color: #e6eef8;
  font-size: 24px;
  cursor: pointer;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: all 200ms ease;
  backdrop-filter: blur(10px);
}

.close-btn:hover {
  background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04));
  border-color: rgba(255,255,255,0.2);
  transform: scale(1.08);
}

.close-btn:active {
  transform: scale(0.96);
}

.close-btn:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(124,58,237,0.2);
}
  `]
})
export class CloseButtonComponent {
  constructor(private router: Router) {}

  closeComponent() {
    this.router.navigate(['']);
  }
}
