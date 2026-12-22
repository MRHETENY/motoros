/*
 * File: motorcycle.component.ts
 * Author: Márton Róbert Hetény
 * Copyright: 2026, Márton Róbert Hetény
 * Group: II-E
 * Date: 2026-12-22
 * Github: https://github.com/MRHETENY/motoros
 * Licenc: MIT
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Motorcycle, MotorcycleService } from '../shared/motorcycle.service';

@Component({
  selector: 'app-motorcycle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './motorcycle.component.html'
})
export class MotorcycleComponent implements OnInit {
  motorcycles: Motorcycle[] = [];
  showModal = false;

  newMotorcycle: Motorcycle = {
    brand: '',
    year: 2024,
    volume: 600,
    mileage: 0
  };

  constructor(private api: MotorcycleService) {}

  ngOnInit(): void {
    this.loadMotorcycles();
  }

  loadMotorcycles(): void {
    this.api.getMotorcycles().subscribe({
      next: (res) => {
        if (Array.isArray(res)) {
          this.motorcycles = res;
        } else if (res && Array.isArray(res.data)) {
          this.motorcycles = res.data;
        } else if (res && Array.isArray(res.motorcycles)) {
          this.motorcycles = res.motorcycles;
        }
      },
      error: (err) => {
        console.error('Hiba a motorkerékpárok lekérésekor:', err);
      }
    });
  }

  openModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveMotorcycle(): void {
    if (!this.newMotorcycle.brand) {
      return;
    }
    this.api.createMotorcycle(this.newMotorcycle).subscribe({
      next: () => {
        this.loadMotorcycles();
        this.newMotorcycle = {
          brand: '',
          year: 2024,
          volume: 600,
          mileage: 0
        };
        this.closeModal();
      },
      error: (err) => {
        console.error('Hiba az új motorkerékpár mentésekor:', err);
      }
    });
  }
}