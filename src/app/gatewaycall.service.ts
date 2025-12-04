import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GatewaycallService {

  constructor(private readonly http: HttpClient) { }

   getApis(): Observable<any> {
    return this.http.get<any>('./assets/api.json');
  }
}
