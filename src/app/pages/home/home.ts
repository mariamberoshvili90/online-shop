import { Component } from '@angular/core';

import { HeroSection } from '../../features/home/components/hero-section/hero-section';
import { CategoriesSection } from '../../features/home/components/categories-section/categories-section';
import { FeaturedProductsComponent } from '../../features/home/components/featured-products/featured-products';
import { NewArrivals } from '../../features/home/components/new-arrivals/new-arrivals';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroSection,
    CategoriesSection,
    FeaturedProductsComponent,
    NewArrivals,
   
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}