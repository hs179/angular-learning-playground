import { AfterContentChecked, AfterContentInit, Component, ContentChild, DoCheck, ElementRef, Input } from '@angular/core';

@Component({
  selector: 'app-my-button',
  standalone: true,
  imports: [],
  templateUrl: './my-button.component.html',
  styleUrl: './my-button.component.css'
})
export class MyButtonComponent implements AfterContentInit, AfterContentChecked{

@Input() user!:string
@ContentChild('readtxt') readtxt!:ElementRef ;

ngOnInit(){
  //  const value = this.readtxt.nativeElement.innerText;

}

ngAfterContentInit(): void {
 const value = this.readtxt.nativeElement.innerText;
}

ngAfterContentChecked(): void {
 console.log('aftercontentchecked')
}



}
