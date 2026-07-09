import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})

export class GalleryComponent {

  lightboxOpen = false;

  currentIndex = 0;

  images: string[] = [

    'assets/images/gallery/heroOtherSide.jpg',

    'assets/images/gallery/resortBathroom.jpg',

    'assets/images/gallery/resortInterior.jpg',

    'assets/images/gallery/resortCoupleRelax.jpg',

    'assets/images/gallery/heroSidefront.jpg',

    'assets/images/gallery/resortThePool.jpg',

    'assets/images/gallery/resortDrinks.jpg',

    'assets/images/gallery/resortCoupleFav.jpg',

    'assets/images/gallery/heroSideview.jpg',

    'assets/images/gallery/resortNightView.jpg',

    'assets/images/gallery/resortTrademills.jpg',

    'assets/images/gallery/resortArchitecture.jpg',

    'assets/images/about/resortExterior.jpg',

    'assets/images/rooms/room2.jpg',

    'assets/images/gallery/resortLobby.jpg',

    'assets/images/gallery/resortNightPool.jpg',

    'assets/images/rooms/room1.jpg',

    'assets/images/gallery/resortBuffet.jpg',

    'assets/images/gallery/resprtGym.jpg',

    'assets/images/gallery/resortSittingArea.jpg',

    'assets/images/rooms/room3.jpg'

  ];

  openImage(index: number): void {

    this.currentIndex = index;

    this.lightboxOpen = true;

    document.body.style.overflow = 'hidden';

  }

  closeImage(): void {

    this.lightboxOpen = false;

    document.body.style.overflow = 'auto';

  }

  nextImage(): void {

    this.currentIndex =
      (this.currentIndex + 1) % this.images.length;

  }

  previousImage(): void {

    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) %
      this.images.length;

  }

}