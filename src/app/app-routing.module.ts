import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './dashboard/home/home.component';
import { ExploreComponent } from './dashboard/explore/explore.component';
import { GalleryComponent } from './dashboard/gallery/gallery.component';
const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },  
  { path: 'home', component: HomeComponent },
  { path: 'explore', component: ExploreComponent },
   { path: 'gallery', component: GalleryComponent  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes , { anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
