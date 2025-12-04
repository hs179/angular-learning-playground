import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[CustomDirective]',
  standalone: true
})
export class CustomDirective {

  constructor(private readonly el: ElementRef) { }

  @HostListener('click') onclick(){
    this.el.nativeElement.style.color = 'red';
  }
  @HostListener('mouseenter') onMouseEnter(){
    this.el.nativeElement.style.color = 'purple';
  }
  @HostListener('mouseout') onMouseOut(){
    this.el.nativeElement.style.color = 'green';
  }

  @HostListener('dblclick') doubleClick() {
    this.el.nativeElement.style.color = 'white';
  }
  
  @HostListener('mouseup') mouseout(){
    this.el.nativeElement.style.color = 'yellow'
  }
}
