import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../entities/product';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {



  constructor(private httpClient: HttpClient) { }

  getProducts (){
    return this.httpClient.get<Product[]>("https://fakestoreapi.com/products")
  }

  getproductById(id:number){
    return this.httpClient.get<Product>(`https://fakestoreapi.com/products/${id}`)
  }

  deleteProduct(id:number){
    return this.httpClient.delete<Product>(`https://fakestoreapi.com/products/${id}`)
  }

  updateProduct(id:number, product:Product){
    return this.httpClient.put<Product>(`https://fakestoreapi.com/products/${id}`, product)
  }

  addproduct(product:Product){
    return this.httpClient.post<Product>(`https://fakestoreapi.com/products`, product)
  }








}
