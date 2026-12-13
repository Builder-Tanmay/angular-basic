import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, input, SimpleChange, SimpleChanges, ViewChild, viewChild } from '@angular/core';
import { log } from 'console';

@Component({
  selector: 'app-child',
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  @ViewChild('para') paragraph!: ElementRef;

  @Input() name="Nisha";


  constructor() { 
    console.log("Constructor:", this.name, this.paragraph);
  }

  ngOnInit() {
    console.log("ngOnInit:",  this.name, this.paragraph);
  }

  ngOnChanges(changes: SimpleChange) {
    console.log("ngOnChanges:", this.name, this.paragraph);
  }

  ngDoCheck() {
    console.log("ngDoCheck:", this.name, this.paragraph);
  }

  ngOnDestroy() {
    console.log("Component Destroyed");
  }

  ngAfterContentInit() {
    console.log("ngAfterContentInit:", this.name, this.paragraph);
  }

  ngAfterContentChecked() {
    console.log("ngAfterContentChecked:", this.name, this.paragraph);
  }

  changeStyle(){
    console.log(this.paragraph.nativeElement);
    this.paragraph.nativeElement.style.color = "red";
    this.paragraph.nativeElement.style.fontSize = "30px";
    this.paragraph.nativeElement.style.fontWeight = "bold";
    this.paragraph.nativeElement.style.fontFamily = "cursive";
    
  }

  ngAfterViewInit() {
    console.log("ngAfterViewInit:", this.paragraph);
  }

  

  

}
