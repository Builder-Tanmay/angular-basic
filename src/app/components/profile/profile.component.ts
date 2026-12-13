import { Component } from '@angular/core';
import { Deactivate } from '../../guards/auth-deactivate.guard';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements Deactivate
 {

  isSaved: boolean = false;

  save() 
  {
    this.isSaved =! this.isSaved;
  }

  canExit(): boolean
  {
    return this.isSaved;
  }

}
