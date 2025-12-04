import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { CloseButtonComponent } from '../close-button/close-button.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CloseButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  constructor(private userService:UserService){
  }
  ngOnInit(): void {
    this.userService.getuser().subscribe(
      data => console.log(data),
      error => console.log("error handle globally......")
    )
   
  }

}
