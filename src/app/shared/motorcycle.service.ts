/*
 * File: motorcycle.service.ts
 * Author: Márton Róbert Hetény
 * Copyright: 2026, Márton Róbert Hetény
 * Group: II-E
 * Date: 2026-12-22
 * Github: https://github.com/MRHETENY/motoros
 * Licenc: MIT
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Motorcycle {
  id?: number;
  brand: string;
  year: number;
  volume: number;
  mileage: number;
}

@Injectable({
  providedIn: 'root'
})
export class MotorcycleService {
  private apiUrl = 'http://localhost:8000/api/motorcycles';

  constructor(private http: HttpClient) {}

  getMotorcycles(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  createMotorcycle(motorcycle: Motorcycle): Observable<any> {
    return this.http.post<any>(this.apiUrl, motorcycle);
  }
}