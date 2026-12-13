import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {

  name="tanmay";
    age=20;
    color="red";
    padding="20px";

    onBtnClick(){
      alert("Button Click !!!!!!!!!!!!!!!!!")
    }

    changeColor(color:string)
    {
      this.color=color;
    }

}
