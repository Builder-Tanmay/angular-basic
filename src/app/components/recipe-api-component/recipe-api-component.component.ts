import { Component } from '@angular/core';
import { RecipeServiceService } from '../../services/recipe-service.service';
import { Receips } from '../../entities/receips';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-api-component',
  imports: [CommonModule],
  templateUrl: './recipe-api-component.component.html',
  styleUrl: './recipe-api-component.component.css'
})
export class RecipeApiComponentComponent {
recipies:Receips[] = [];
  constructor(private recipeService: RecipeServiceService) {
   }

   ngOnInit() {
    this.recipeService.getRecipes().subscribe({
      next: (data) => {
        this.recipies = data.recipes;
      }
    });


}








}
