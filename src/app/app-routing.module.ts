import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './dashboard/home/home.component';

const routes: Routes = [

{ path:'', redirectTo:'home', pathMatch:'full' },

{ path:'home', component:HomeComponent }

];

@NgModule({

imports:[

RouterModule.forRoot(routes,{

scrollPositionRestoration:'top'

})

],

exports:[RouterModule]

})

export class AppRoutingModule { }