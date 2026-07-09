import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { SuitesComponent } from './suites/suites.component';
import { ExperiencesComponent } from './experiences/experiences.component';
import { AmenitiesComponent } from './amenities/amenities.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { CtaComponent } from './cta/cta.component';
import { FooterComponent } from './footer/footer.component';
import { ContactComponent } from './contact/contact.component';



@NgModule({
  declarations: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SuitesComponent,
    ExperiencesComponent,
    AmenitiesComponent,
    TestimonialsComponent,
    CtaComponent,
    FooterComponent,
    ContactComponent
  ],
  imports: [
    CommonModule
  ]
})
export class DashboardModule { }
