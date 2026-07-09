import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { HomeComponent } from './dashboard/home/home.component';
import { GalleryComponent } from './dashboard/gallery/gallery.component';
import { NavbarComponent } from './dashboard/navbar/navbar.component';
import { HeroComponent } from './dashboard/hero/hero.component';
import { AboutComponent } from './dashboard/about/about.component';
import { SuitesComponent } from './dashboard/suites/suites.component';
import { ExperiencesComponent } from './dashboard/experiences/experiences.component';
import { AmenitiesComponent } from './dashboard/amenities/amenities.component';
import { TestimonialsComponent } from './dashboard/testimonials/testimonials.component';
import { CtaComponent } from './dashboard/cta/cta.component';
import { FooterComponent } from './dashboard/footer/footer.component';
 

@NgModule({
declarations: [

AppComponent,

HomeComponent,

NavbarComponent,

HeroComponent,

AboutComponent,

SuitesComponent,

ExperiencesComponent,

AmenitiesComponent,

GalleryComponent,

TestimonialsComponent,

CtaComponent,

FooterComponent

],

  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: environment.production,
      registrationStrategy: 'registerWhenStable:30000'
    })
  ],

  providers: [],

  bootstrap: [AppComponent]
})

export class AppModule { }