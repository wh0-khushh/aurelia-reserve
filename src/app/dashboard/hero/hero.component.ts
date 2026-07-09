import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
selector:'app-hero',
templateUrl:'./hero.component.html',
styleUrls:['./hero.component.css']
})

export class HeroComponent implements OnInit,OnDestroy{

currentImage=0;

private interval:any;

ngOnInit(){

const images=document.querySelectorAll('.hero-image');

this.interval=setInterval(()=>{

images[this.currentImage].classList.remove('active');

this.currentImage=(this.currentImage+1)%images.length;

images[this.currentImage].classList.add('active');

},6000);

}

ngOnDestroy(){

clearInterval(this.interval);

}

}