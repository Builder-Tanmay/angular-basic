import { Component } from '@angular/core';
import { ProductComponent } from '../product/product.component';
import { RecipeComponent } from '../recipe/recipe.component';
import { OutputComponent } from '../output/output.component';

@Component({
  selector: 'app-input-and-output',
  imports: [ProductComponent, RecipeComponent, OutputComponent],
  templateUrl: './input-and-output.component.html',
  styleUrl: './input-and-output.component.css'
})
export class InputAndOutputComponent {

  productName="Laptop"
  pDescription="This is a good product"
  price=100
  imageUrl="abc.png"

  receivedData(msg:string)
  {
    alert(msg)
  }

}
