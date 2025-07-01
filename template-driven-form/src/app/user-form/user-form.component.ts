import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {
  user = {
    name: '',
    email: '',
    password: '',
    gender: '',
    country: '',
    terms: false
  };

  countries = ['India', 'USA', 'Canada', 'Australia', 'Germany'];

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Submitted:', this.user);
      alert('Form submitted successfully! Thanks for Submiting Our form. Visit Again!!');
      form.reset();
    }
  }
}

