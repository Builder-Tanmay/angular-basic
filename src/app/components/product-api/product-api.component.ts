import { Component } from '@angular/core';
import { ProductApiService } from '../../services/product-api.service';
import { Product } from '../../entities/product';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-api',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-api.component.html',
  styleUrl: './product-api.component.css'
})
export class ProductApiComponent {

  products:Product[]=[]

  constructor(private productApiService: ProductApiService, private ActivatedRoute: ActivatedRoute) { } 
    

   

   ngOnInit() {
    

    this.ActivatedRoute.queryParams
    .subscribe({
      next:(value) => {
        console.log(value);
        this.getProducts(value['category']) 
      
    
      }}
    )

    
   }

   getProducts(f:string ){
    this.productApiService.getProducts()
    .subscribe({
      next:(data)=> {
        if(f)
          this.products=data.filter(p=>p.category==f)
        else
          this.products=data
      }
     })
}









































































}
