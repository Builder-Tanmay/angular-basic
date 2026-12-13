import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'total'
})
export class TotalPipe implements PipeTransform {

  transform(value: string, ...marks: number[]): string {

    let sum = marks.reduce ((a,b)=>a+b)

    return `Value has got total: ${sum} marks `;
  }

}
