import { Routes } from '@angular/router';
import { PlaygroundRxjsComponent } from './playground-rxjs/playground-rxjs.component';
import { PlayComponent } from './playground/play/play.component';
import { DropdownPlaygroundComponent } from './dropdown-playground/dropdown-playground.component';
import { HomeComponent } from './home/home.component';
import { ExpenseComponent } from './expense/expense.component';
import { WatchlistComponent } from './watchlist/watchlist.component';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './services/auth.guard';
import { SmartphoneComponent } from './smartphone/smartphone.component';
import { productResolver } from './services/product.resolver';
import { CoffeeMakerComponent } from './coffee-maker/coffee-maker.component';
import { ChangedetectionComponent } from './changedetection/changedetection.component';
import { LifecycleComponent } from './lifecycle/lifecycle.component';
// import { TimmerComponent } from './timmer/timmer.component';

export const routes: Routes = [
    {path:'', component:LoginComponent, pathMatch:'full'},
    {path:'login', component:LoginComponent},
    {path:'playground_Rxjs', component:PlaygroundRxjsComponent},
    {path:'play', component:PlayComponent,canActivate:[authGuard]},
    {path:'dropdown', component:DropdownPlaygroundComponent},
    {path:'home', component:HomeComponent},
    {path:'expense', component:ExpenseComponent},
    {path:'watchlist', component:WatchlistComponent},
    {path:'CoffeeMaker', component:CoffeeMakerComponent},
    {path:'changedetection', component:ChangedetectionComponent},
    {path:'lifecycle', component:LifecycleComponent},
    {path:'smartphone', component:SmartphoneComponent, resolve: { phones: productResolver } },
    {path:'timmer', loadComponent:()=>import('./timmer/timmer.component').then(m => m.TimmerComponent)},
    {path:'**', redirectTo:'/login'}  // Redirect any unknown routes to login
];
