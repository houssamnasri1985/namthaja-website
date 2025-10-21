import { Routes } from '@angular/router';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { Culture } from './culture/culture';
import { Homepage } from './homepage/homepage';
import { OurServices } from './our-services/our-services';
import { Portfolio } from './portfolio/portfolio';
import { Resources } from './resources/resources';
import { Formtest } from './formtest/formtest';

export const routes: Routes = [
  { path: '', component: Homepage },
  { path: 'about', component: About },
  { path: 'contact-us', component: ContactUs },
  { path: 'contact', component: ContactUs }, // Alternative route
  { path: 'culture', component: Culture },
  { path: 'services', component: OurServices },
  { path: 'portfolio', component: Portfolio },
  { path: 'resources', component: Resources },
  { path: 'form', component: Formtest },
  { path: '**', redirectTo: '/' } // Wildcard route for 404 handling
];
