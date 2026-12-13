import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

 @Input() title="product Name"
  @Input() description=" this product .........................."
   @Input() price=0
  @Input() imageUrl="abcd.png"

}
