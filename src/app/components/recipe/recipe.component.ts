import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-recipe',
  imports: [],
  templateUrl: './recipe.component.html',
  styleUrl: './recipe.component.css'
})
export class RecipeComponent {

  @Input() name="Recipe Name"
   @Input() image="recipr.jpeg"
   @Input() rating=0

}
