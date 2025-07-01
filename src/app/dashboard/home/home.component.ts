import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private router: Router, private route: ActivatedRoute) {
 
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  }

  ngOnInit(): void {
 
  }

  scrollToRetreats() {
    const retreats = document.getElementById('retreats-section');
    if (retreats) {
      retreats.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToExploreSection() {
    const explore = document.querySelector('.explore-section');
    if (explore) {
      explore.scrollIntoView({ behavior: 'smooth' });
    }
  }

  goToExploreComponent() {
    this.router.navigate(['/explore']);
  }

  reloadHome() {
    this.router.navigate(['/']);
  }
}
