import { AfterViewChecked, AfterViewInit, Component, DoCheck, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MyButtonComponent } from '../reusable/my-button/my-button.component';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [MyButtonComponent],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.css'
})
export class LifecycleComponent implements OnInit , AfterViewInit, AfterViewChecked, DoCheck, OnDestroy{
 
  
  http = inject(HttpClient)
  name:string = ""
  @ViewChild('readvalue') myread!:ElementRef;
  URL = "https://jsonplaceholder.typicode.com/users"
  ngOnInit() {
    setTimeout(()=>{
      this.name = "harry"
    },9000)
  }

  ngAfterViewInit() {
      const value = this.myread.nativeElement.value
  }
  ngAfterViewChecked(): void {
   console.log("viewchecked")
  }
  readfun(){
    this.name = 'sandeep'
    // const value = this.myread.nativeElement.value
    // console.log(value)
    
  }

  ngDoCheck(): void {
    console.log("ngdocheck")
  }
  dataShow:any[]=[]
  subscriptionList:Subscription[] = []
  getuser(){
   const sub =  this.http.get(this.URL).subscribe((data:any)=>{
      this.dataShow = data
    })
    this.subscriptionList.push(sub)
  }

   ngOnDestroy(): void {
  this.subscriptionList.forEach(sub => {
    sub.unsubscribe();
  })
  }



}
