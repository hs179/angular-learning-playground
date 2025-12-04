import { Component, OnInit } from '@angular/core';
import { AsyncSubject, BehaviorSubject, debounceTime, ReplaySubject, Subject } from 'rxjs';
import { CustomDirective } from '../custom.directive';
import { CurrencyPipe, LowerCasePipe, UpperCasePipe, DatePipe,  CommonModule } from '@angular/common';
import { ExclaimPipe } from '../exclaim.pipe';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CloseButtonComponent } from '../close-button/close-button.component';

@Component({
  selector: 'app-playground-rxjs',
  standalone: true,
  imports: [CustomDirective, CurrencyPipe, UpperCasePipe, LowerCasePipe, DatePipe, ExclaimPipe, CommonModule, FormsModule, CloseButtonComponent],
  templateUrl: './playground-rxjs.component.html',
  styleUrl: './playground-rxjs.component.css'
})
export class PlaygroundRxjsComponent implements OnInit {

   constructor(private readonly http: HttpClient) {}
   
  displaypromise:any[] = []

  // for observable
  allPosts: any[] = [];
  filteredPosts: any[] = [];
  searchText: string = '';

  searchSubject = new Subject<string>();

   // -------------------------
  // For ReplaySubject
  // -------------------------
  Replysubjectvalue: any;
  replysubjectvalueshow: string[] = [];
  replaysubject$ = new ReplaySubject<string>(2);

  // For second subscriber display
  secondSubscriberValues: string[] = [];


  // async-subject example
Asyncvalue: any;
Asyncvalueshow: any;
Asyncvalueshow2: string[] = [];

  
  ngOnInit(): void {
     this.promiseExample()

    //  for observable Fetch all data from API

    this.http.get<any[]>("https://jsonplaceholder.typicode.com/posts")
    .subscribe(data =>{
      this.allPosts = data;
      this.filteredPosts = data;
    })

     // 2️ Handle search input with debounce
    this.searchSubject.pipe(
      debounceTime(500)
    ).subscribe(searchText => {
      this.filteredPosts = this.allPosts.filter(post => 
        post.title.toLowerCase().includes(searchText.toLowerCase())
      )
    })


    // rxjs subject start
    this.subjectObs$.subscribe(subValue => {
      this.subjectvalueshow = subValue
    })
    // rxjs subject end


    // rxjs behaviorsubject start
    this.behavoursubject$.subscribe(behvalue => {
      this.Behaviorvalueshow = behvalue
    })
    // rxjs behaviorsubject end 

    // rxjs replysubject start

  
    this.replaysubject$.subscribe(repsubval => {
      this.replysubjectvalueshow.push(repsubval);
    });


    // rxjs replysubject emd


    // rxjs asyncsubject
     this.asyncSubject$.subscribe(val => {
    this.Asyncvalueshow = val;
    console.log('Subscriber 1 received:', val);
  });
    // rxjs asyncsubject



  }

// Observable example
  // called from template on (input)
  onSearchChange(searchValue: string) {
    this.searchSubject.next(searchValue);
  }


  currencyValue = "2000";
  Nameforpipe = "Robert Downey Jr";
  todayDate = new Date();

  // promise example
  async promiseExample(){
    try{
    const userPromise = await fetch('https://jsonplaceholder.typicode.com/posts')
    const cards = await userPromise.json()
    console.log(cards);
    
    this.displaypromise = cards
     console.log("cards",this.displaypromise);
    
    } catch(err){
      console.log('Error',err)
    }
  }


  // rxjs subject start
  subjectvalue:any
  subjectObs$ = new Subject<string>();
  subjectvalueshow:any
  subjectfunction(value:any){
    this.subjectObs$.next(value);
    
  }
  // rxjs subject end


  // rxjs behvaiorsubject start
  Behaviorvalue:any
  Behaviorvalueshow:any
  behavoursubject$ =  new BehaviorSubject<string>("hello")
  Behaviorvalueshow2: string[] = [];
 behaviorfunction(value: string) {
  if (!value) return;
  this.behavoursubject$.next(value);
  this.Behaviorvalue = ''; // clear input
}

addNewBehaviorSubscriber() {
  this.behavoursubject$.subscribe(val => {
    console.log('🆕 Behavior new subscriber received:', val);
    this.Behaviorvalueshow2.push(val);
  });
}
  // rxjs behaviorsubject end



  // rxjs replysubject start
  
  replaysubjectfunction(value:string){
  if (!value) return; // avoid undefined or empty pushes
  this.replaysubject$.next(value);
  this.Replysubjectvalue = ''; // clear input after push (optional)

  }


   // 🔥 Add a NEW subscriber dynamically
  addNewSubscriber() {
    this.replaysubject$.subscribe(val => {
      console.log('🆕 New subscriber received:', val);
      this.secondSubscriberValues.push(val);
    });
  }

  // rxjs replysubject end



  // rxjs async
asyncSubject$ = new AsyncSubject<string>();
  // Create AsyncSubject
 asyncFunction(value: string) {
  if (!value) return;
  this.asyncSubject$.next(value);
  this.Asyncvalue = ''; // clear input
}

// Add a new subscriber dynamically
addNewAsyncSubscriber() {
  this.asyncSubject$.subscribe(val => {
    console.log('🆕 Async new subscriber received:', val);
    this.Asyncvalueshow2.push(val);
  });
}

// Complete subject to trigger emission
completeAsyncSubject() {
  this.asyncSubject$.complete();
}

  // rxjs async
  



}
