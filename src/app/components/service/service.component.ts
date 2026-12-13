import { Component, inject } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { Category, CategoryService } from '../../services/category.service';
import { LoggerService } from '../../services/logger.service';

@Component({
  selector: 'app-service',
  imports: [CommonModule],
  templateUrl: './service.component.html',
  styleUrl: './service.component.css',
  providers: [LoggerService]
})
export class ServiceComponent {

  products:Product[] = [];

  constructor(private  productService:ProductService, 
    private logger: LoggerService)
  {
      this.productService=this.productService;
  }



  getProducts()
  {
    this.products = this.productService.products;
  }


  categories:Category[] = [];

  CategoryService = inject(CategoryService);

  getCategories()
{
  this.categories = this.CategoryService.categories;
  console.log(this.categories);
  this.logger.printWarning('Categories fetched successfully!');
}


}


