import { Component } from '@angular/core';
import { Product } from '../../entities/product';
import { ProductApiService } from '../../services/product-api.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {

  product!:Product

  constructor(private productApiService: ProductApiService, private ActivatedRoute: ActivatedRoute) { }

  getProduct(id:number){
    this.productApiService.getproductById(id).subscribe({
      next: (data) => this.product = data
    });
  }

  viewDetails(product:Product){
    this.product = product;
  }

  ngOnInit(){
    this.ActivatedRoute.params
    .subscribe({
      next:(value) => {
        this.getProduct(value['productId']);
      }
    })
    

    
  }

}
