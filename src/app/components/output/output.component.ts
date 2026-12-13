import { Component, EventEmitter, Output, output } from '@angular/core';

@Component({
  selector: 'app-output',
  imports: [],
  templateUrl: './output.component.html',
  styleUrl: './output.component.css'
})
export class OutputComponent {

 @Output() eventEmitter = new EventEmitter<string>();

 sentData()
 {
  this.eventEmitter.emit("MEssege from Child ")
 }

}
