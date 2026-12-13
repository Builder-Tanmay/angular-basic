import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent,CommonModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {


  name="Anisha";

  changeName(name: string) {
    this.name = name;
  }


  isVisible = true;

  changeVisibility() {
    this.isVisible = !this.isVisible;
  }




}