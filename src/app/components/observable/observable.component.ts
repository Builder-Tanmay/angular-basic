import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { catchError, filter, from, interval, map, Observable, of, take } from 'rxjs';

@Component({
  selector: 'app-observable',
  imports: [CommonModule],
  templateUrl: './observable.component.html',
  styleUrl: './observable.component.css'
})
export class ObservableComponent {

  // observable1=new Observable((observer)=>{
  //   observer.next(11);
  //   observer.error(new Error('Something went wrong'));
  //   observer.next(22);
  //   observer.next(33);
  //   observer.complete();
  // });

  data:any[] =[]

  observable1=new Observable((observer)=>{
    setTimeout(()=>{ observer.next(11); }, 1000);
    setTimeout(()=>{ observer.next(22); }, 2000);
    setTimeout(()=>{ observer.next(33); }, 3000);
    setTimeout(()=>{ observer.next(44); }, 4000);
    setTimeout(()=>{ observer.complete(); }, 4500);
    // setTimeout(()=>{ observer.error(new Error('Something went wrong')); }, 3500);
  });

  getData1(){
    this.data=[];
   this.observable1.subscribe({
    next:(v)=>{ this.data.push(v); },
    error:(error)=>{ alert(error.message); },
    complete:()=>{ alert('Observable completed'); }
   })    
}

getData2(){

  this.data=[];
  from("Hello")
  .subscribe({
    next:(v)=>{ this.data.push(v); },
    error:(error)=>{ alert(error.message); },
    complete:()=>{ alert('Observable completed'); }
   }) 

}

getData3(){
  this.data=[];
  of(12,"hello",true,12.5)
  .subscribe({
    next:(v)=>{ this.data.push(v); },
    error:(error)=>{ alert(error.message); },
    complete:()=>{ alert('Observable completed'); }
   }) 

}

getData4(){
  this.data=[];
  let sub = interval(1000)
  .pipe(
    map((v)=>{ return v*10; })
  )
  .subscribe({
    next:(v)=>{ this.data.push(v); },
    error:(error)=>{ alert(error.message); },
    complete:()=>{ alert('Observable completed'); }
   }) 
   setTimeout(()=>{
    sub.unsubscribe();
   }, 5000)
   

}

getData5(){
  this.data=[];
  from([1,25,98,45,12,78,65])
  .pipe(
    filter((v)=>v%2==0)
  )
  .subscribe({
    next:(v)=>{ this.data.push(v); },
    error:(error)=>{ alert(error.message); },
    complete:()=>{ alert('Observable completed'); }
   })

}

getData6(){
  this.data=[];
  let sub = interval(1000)
  .pipe(
    filter((v)=>v%2==0),
  )
  .subscribe({
    next:(v)=>{ this.data.push(v); },
    error:(error)=>{ alert(error.message); },
    complete:()=>{ alert('Observable completed'); }
    
    
   })
    setTimeout(()=>{
    sub.unsubscribe();
   }, 10000)

}




getData7() {
  let sub = interval(1000).pipe(
    map(v => {
      if (v === 3) {
        throw new Error("Something went wrong");
      }
      return v;
    }),
    catchError(error => {
      console.log(error.message);
      return of(10, 67, 45);
    })
  ).subscribe(val => console.log(val));
}
































}

