import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Receips } from '../entities/receips';

@Injectable({
  providedIn: 'root'
})
export class RecipeServiceService {

  constructor(private httpClient: HttpClient) {
   }

    getRecipes() {
      return this.httpClient.get<{ recipes: Receips[] }>('https://dummyjson.com/recipes')
    }



   }

