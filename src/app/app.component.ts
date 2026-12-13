import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginServiceService } from './services/login-service.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  // isLoggedIn = this.loginService.isAuthenticated();

  constructor(private loginService: LoginServiceService) 
  {

  }

  toggleLogin() {
    this.loginService.toggleLogin();
  }

  isloggedin() {
    {
      return this.loginService.isAuthenticated();
    }

}













}
