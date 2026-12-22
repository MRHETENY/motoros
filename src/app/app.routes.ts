/*
 * File: app.routes.ts
 * Author: Márton Róbert Hetény
 * Copyright: 2026, Márton Róbert Hetény
 * Group: II-E
 * Date: 2026-12-22
 * Github: https://github.com/MRHETENY/motoros
 * Licenc: MIT
 */

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MotorcycleComponent } from './motorcycle/motorcycle.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'motorcycle', component: MotorcycleComponent },
  { path: 'about', component: AboutComponent }
];