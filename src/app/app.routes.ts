import { Routes } from '@angular/router';
import { DataBindingComponent } from './components/data-binding/data-binding.component';
import { HomeComponent } from './components/home/home.component';
import { InputAndOutputComponent } from './components/input-and-output/input-and-output.component';
import { PipeComponent } from './components/pipe/pipe.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { ServiceComponent } from './components/service/service.component';
import { LifecycleComponent } from './components/lifecycle/lifecycle.component';
import { ObservableComponent } from './components/observable/observable.component';
import { ProductApiComponent } from './components/product-api/product-api.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { RecipeApiComponentComponent } from './components/recipe-api-component/recipe-api-component.component';
import { ErrorComponent } from './components/error/error.component';
import { authGuard } from './guards/auth.guard';
import { CreatebookComponent } from './components/createbook/createbook.component';
import { DeletebookComponent } from './components/deletebook/deletebook.component';
import { BookComponent } from './components/book/book.component';
import { authchildGuard } from './guards/authchild.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { authDeactivateGuard } from './guards/auth-deactivate.guard';
import { authMatchGuard } from './guards/auth-match.guard';
import { FormHandling1Component } from './components/form-handling1/form-handling1.component';
import { FormHandling2Component } from './components/form-handling2/form-handling2.component';
import { SignalComponent } from './components/signal/signal.component';

export const routes: Routes = [

    {
        path:'data-binding',
        component:DataBindingComponent
    },{

        path:'',
        component:HomeComponent
    },
    {
        path:'input-output',
        component:InputAndOutputComponent,
        canActivate:[authGuard]
    },
    {
        path: 'pipes',
        component:PipeComponent,
        canMatch:[authMatchGuard]
    },
    {
        path: 'directives',
        component:DirectivesComponent
    },
    {
        path: 'service',
        component:ServiceComponent
    },
    {
        path: 'lifecycle',
        component:LifecycleComponent
    },
   { 
  path: 'observable', 
  loadComponent: () => import('./components/observable/observable.component').then(m => m.ObservableComponent)
  
},

    {
        path: 'product-api',
        component: ProductApiComponent
    },
    // {
    //     path: 'product-detail/:productId',
    //     component: ProductDetailComponent
    // },
    {
        path: 'recipes',
        component: RecipeApiComponentComponent
    },
    {
        path: 'books',
        component: BookComponent,
        canActivateChild:[authchildGuard],
        children: [
            {
                path:'create-book',
                component: CreatebookComponent
            },
            {
                path:'delete-book',
                component: DeletebookComponent
            }
        ]
            }

        ,
        {
            path : 'profile',
            component: ProfileComponent,
            canDeactivate: [authDeactivateGuard]
             
        }   ,

        {
            path :'form-handling1',
            component: FormHandling1Component
        },

         {
            path :'form-handling2',
            component: FormHandling2Component
        },
        {
            path: 'signal',
            component: SignalComponent
        }



    // Wildcard route for a 404 page  
    ,  
    {
        path: '**',
        component: ErrorComponent
    }
    

];
