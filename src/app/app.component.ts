import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { PersonalTrainingComponent } from './personal-training/personal-training.component';
import { GalleryComponent } from './gallery/gallery.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { MerchandiseComponent } from './merchandise/merchandise.component';
import { FooterComponent } from './footer/footer.component';
import { ClassesComponent } from './classes/classes.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterModule,
    RouterOutlet,
    HeaderComponent,
    HomeComponent,
    AboutComponent,
    PersonalTrainingComponent,
    GalleryComponent,
    TestimonialsComponent,
    MerchandiseComponent,
    FooterComponent,
    ClassesComponent,

  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Cardiobox';
}
