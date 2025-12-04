import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) {}
  isLoggedIn = signal(false); 
  private API_URL = 'https://jsonplaceholder.typicode.com/unknown-endpoint'; // wrong URL to force error


  getuser():Observable<any>{
    return this.http.get(this.API_URL)
  }
}
