import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { WelcomePipe } from '../../pipes/welcome.pipe';
import { TotalPipe } from '../../pipes/total.pipe';

@Component({
  selector: 'app-pipe',
  imports: [CommonModule,WelcomePipe,TotalPipe],
  templateUrl: './pipe.component.html',
  styleUrl: './pipe.component.css'
})
export class PipeComponent {
  msg="Angular is easy"

  user = {id:101,name:"Tanmay",age:20}
 curDate=new Date()

}
