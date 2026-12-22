/*
 * File: main.ts
 * Author: Márton Róbert Hetény
 * Copyright: 2026, Márton Róbert Hetény
 * Group: II-E
 * Date: 2026-12-22
 * Github: https://github.com/MRHETENY/motoros
 * Licenc: MIT
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));