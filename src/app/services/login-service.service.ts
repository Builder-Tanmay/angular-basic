import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

isLoggedin= false;

isAuthenticated(){
  return this.isLoggedin;
}


toggleLogin(){
  this.isLoggedin = !this.isLoggedin; 
}











}
