import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {

  modalOpen = false;
  modalImageSrc = '';

  galleryImages = [
    { small: 'assets/gallery1.webp', large: 'assets/gallery1.webp' },
    { small: 'assets/resortLogo.avif', large: 'assets/resortLogo.avif' },
    { small: 'assets/night.webp', large: 'assets/night.webp' },
    { small: 'assets/multi.webp', large: 'assets/multi.webp' },
    { small: 'assets/blueBrick.webp', large: 'assets/blueBrick.webp' },
    { small: 'assets/redBrick.webp', large: 'assets/redBrick.webp' },
    { small: 'assets/about2.webp', large: 'assets/about2.webp' },
    { small: 'assets/gallery3.jpg', large: 'assets/gallery3.jpg' },
    { small: 'assets/gallery2.webp', large: 'assets/gallery2.webp' },
    { small: 'assets/about1.webp', large: 'assets/about1.webp' },
    { small: 'assets/gallery4.webp', large: 'assets/gallery4.webp' },
    { small: 'assets/gallery5.jpg', large: 'assets/gallery5.jpg' }
  ];

  constructor() { }

  ngOnInit(): void { }

  openModal(image: { small: string; large: string }) {
    this.modalImageSrc = image.large;
    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
  }
}
