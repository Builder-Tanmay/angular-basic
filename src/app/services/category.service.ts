import { Injectable } from '@angular/core';


export interface Category {
  id: number;
  name: string;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  categories: Category[] = [
    { id: 1, name: 'Electronics', image: 'electronics.jpg' },
    { id: 2, name: 'Clothing', image: 'clothing.jpg' },
    { id: 3, name: 'Books', image: 'books.jpg' },
    { id: 4, name: 'Home & Kitchen', image: 'home_kitchen.jpg' },
    { id: 5, name: 'Sports & Outdoors', image: 'sports_outdoors.jpg' },
  ];
  constructor() { }
}
