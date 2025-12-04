import { Component, inject, OnInit } from '@angular/core';
import { GatewaycallService } from '../../gatewaycall.service';
import { HttpClient } from '@angular/common/http';
import { CloseButtonComponent } from '../../close-button/close-button.component';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-play',
  standalone: true,
  imports: [CloseButtonComponent,ReactiveFormsModule],
  templateUrl: './play.component.html',
  styleUrl: './play.component.css'
})
export class PlayComponent  implements OnInit {

  constructor(private readonly gateway_call:GatewaycallService,  private readonly http: HttpClient){}



  ngOnInit() {
  //  this.gateway_call.getApis().subscribe(apilist => {
  // console.log(apilist);
  
  // })

}
}
