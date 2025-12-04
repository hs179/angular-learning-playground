import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { error } from 'console';
import { MyUlTableComponent } from "../reusable/my-ul-table/my-ul-table.component";

interface post{
  userId:number,
  id:number,
  title:string,
  body:string
}

@Component({
  selector: 'app-changedetection',
  standalone: true,
  imports: [MyUlTableComponent],
  templateUrl: './changedetection.component.html',
  styleUrl: './changedetection.component.css',
  // changeDetection:ChangeDetectionStrategy.OnPush
})
export class ChangedetectionComponent implements OnInit{

  
  http = inject(HttpClient)
  // changedetectionref =  inject(ChangeDetectorRef)
  url = "https://jsonplaceholder.typicode.com/posts"

  constructor(private changedetref: ChangeDetectorRef){}
  courseName="angular"

  ngOnInit() {
    
    this.getUser();
  
  }
  
  data:any[]=[]
  // getUser(){
  //   this.http.get<any>(this.url).subscribe({
  //     next:(response) => {
  //      response.forEach((element:post) => {
  //       this.data.push({
  //         "UID":element.userId,
  //         "SID":element.id,
  //         "TITLE":element.title,
  //         "BODY":element.body
  //       })
  //       console.log(this.data);
  //       setTimeout(()=> {
  //         this.changedetref.detectChanges()
  //       },2000)
        
  //      });
  //     },
  //     error:(error) => {
  //       console.log("error",error)
  //     },
  //     complete:()=>{
  //       console.log('completed');
  //     }     
  // })
  // }


  getUser(){
  this.http.get<post[]>(this.url).subscribe({
    next:(response) => {
      this.data = response.map(element => ({
        UID: element.userId,
        SID: element.id,
        TITLE: element.title,
        BODY: element.body
      }));
    }
  });
}


  update(){
    this.courseName="react"
  }

  // getUser(){
  //  this.http.get(this.url).subscribe((res:any) => {
  //   this.data = res
  //  })
  // }


 

}
