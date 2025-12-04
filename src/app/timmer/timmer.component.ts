import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CloseButtonComponent } from '../close-button/close-button.component';

@Component({
  selector: 'app-timmer',
  standalone: true,
  imports: [FormsModule, CommonModule, CloseButtonComponent],
  templateUrl: './timmer.component.html',
  styleUrl: './timmer.component.css',
  // changeDetection:ChangeDetectionStrategy.OnPush
})
export class TimmerComponent implements OnInit {
  ngOnInit(): void {
  }

  hour: number = 0;
  minute: number = 0;
  second: number = 0;

  // displayHour: string = '00';
  // displayMinute: string = '00';
  // displaySecond: string = '00';

  displayHour = signal('00');
  displayMinute = signal('00');
  displaySecond = signal('00')

  remainingSeconds: number = 0;
  interval: any;
  isRunning: boolean = false;

  startTimer() {
    // Convert to total seconds
    this.remainingSeconds = (this.hour * 3600) + (this.minute * 60) + this.second;

    if (this.remainingSeconds <= 0 || this.isRunning) {
      return;
    }

    this.isRunning = true;

    this.interval = setInterval(() => {
      this.remainingSeconds--;

      this.updateDisplay();

      if (this.remainingSeconds <= 0) {
        this.pauseTimer();
      }

    }, 1000);
  }

  pauseTimer() {
    clearInterval(this.interval);
    this.isRunning = false;
  }

  resetTimer() {
    this.pauseTimer();

    this.hour = 0;
    this.minute = 0;
    this.second = 0;

    // this.displayHour = '00';
    // this.displayMinute = '00';
    // this.displaySecond = '00';

    this.displayHour.set('00')
    this.displayMinute.set('00')
    this.displaySecond.set('00')
  }

  updateDisplay() {
    let h = Math.floor(this.remainingSeconds / 3600);
    let m = Math.floor((this.remainingSeconds % 3600) / 60);
    let s = this.remainingSeconds % 60;

    this.displayHour.set(h < 10 ? '0' + h : '' + h)
    this.displayMinute.set(m < 10 ? '0' + m : '' + m)
    this.displaySecond.set(s < 10 ? '0' + s : '' + s)
  }


}
