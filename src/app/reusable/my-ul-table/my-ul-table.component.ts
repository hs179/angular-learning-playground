import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-my-ul-table',
  standalone: true,
  imports: [],
  templateUrl: './my-ul-table.component.html',
  styleUrl: './my-ul-table.component.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class MyUlTableComponent {
  @Input() itemList:any[] = []

  changedetection(){
    console.log("viewchanged");
    
  }


}
