import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';

// Adaptador de fechas para que el Datepicker entienda el formato español DD/MM/YYYY al escribir a mano
@Injectable()
export class SpanishDateAdapter extends NativeDateAdapter {
  override parse(value: unknown): Date | null {
    if (typeof value === 'string' && value.trim()) {
      const parts = value.trim().split('/');
      if (parts.length === 3) {
        const day = Number(parts[0]);
        const month = Number(parts[1]) - 1;
        const year = Number(parts[2]);
        const date = new Date(year, month, day);

        if (
          !isNaN(date.getTime()) &&
          date.getFullYear() === year &&
          date.getMonth() === month &&
          date.getDate() === day
        ) {
          return date;
        }
        return null;
      }
    }
    return super.parse(value);
  }

  override getFirstDayOfWeek(): number {
    return 1;
  }
}
