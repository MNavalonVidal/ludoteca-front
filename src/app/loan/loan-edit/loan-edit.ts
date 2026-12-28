import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Loan } from '../model/loan';
import { LoanService } from '../loan';

import { Customer } from '../../customer/model/customer';
import { CustomerService } from '../../customer/customer';

import { Game } from '../../game/model/game';
import { GameService } from '../../game/game';

import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-loan-edit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
  ],
  templateUrl: './loan-edit.html',
  styleUrl: './loan-edit.scss',
})
export class LoanEdit implements OnInit {
  private readonly MAX_DURATION_DAYS = 14;
  private readonly MS_PER_DAY = 86400000;

  private readonly loanService = inject(LoanService);
  private readonly customerService = inject(CustomerService);
  private readonly gameService = inject(GameService);

  private readonly dialogRef = inject(MatDialogRef<LoanEdit>);
  private readonly data = inject(MAT_DIALOG_DATA);

  customers: Customer[] = [];
  games: Game[] = [];

  loan: Loan = {
    customer: {} as Customer,
    game: {} as Game,
    startDate: '',
    endDate: '',
  };

  startDate: Date | null = null;
  endDate: Date | null = null;
  protected readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    if (this.data?.loan) {
      // Clona el préstamo y también customer y game para no modificar la tabla si el usuario pulsa Cancelar
      this.loan = {
        ...this.data.loan,
        customer: { ...this.data.loan.customer },
        game: { ...this.data.loan.game },
      };

      this.startDate = this.loan.startDate ? new Date(this.loan.startDate + 'T00:00:00') : null;

      this.endDate = this.loan.endDate ? new Date(this.loan.endDate + 'T00:00:00') : null;
    }

    this.customerService.getCustomers().subscribe((customers) => {
      this.customers = customers;
    });

    this.gameService.getGames().subscribe((games) => {
      this.games = games;
    });
  }

  save(): void {
    this.errorMessage.set(null);

    if (!this.loan.customer?.id || !this.loan.game?.id || !this.startDate || !this.endDate) {
      this.errorMessage.set('Todos los campos son obligatorios');
      return;
    }

    const startDate = this.formatDate(this.startDate);
    const endDate = this.formatDate(this.endDate);

    if (endDate < startDate) {
      this.errorMessage.set('La fecha de fin no puede ser anterior a la de inicio');
      return;
    }

    const duration =
      Math.round(
        (Date.UTC(this.endDate.getFullYear(), this.endDate.getMonth(), this.endDate.getDate()) -
          Date.UTC(
            this.startDate.getFullYear(),
            this.startDate.getMonth(),
            this.startDate.getDate(),
          )) /
          this.MS_PER_DAY,
      ) + 1;

    if (duration > this.MAX_DURATION_DAYS) {
      this.errorMessage.set(`El préstamo no puede superar los ${this.MAX_DURATION_DAYS} días`);
      return;
    }

    const loanToSave: Loan = {
      ...this.loan,
      startDate,
      endDate,
    };

    this.loanService.saveLoan(loanToSave).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error al guardar préstamo:', err);

        const message =
          typeof err.error === 'string' ? err.error : 'No se ha podido guardar el préstamo';
        this.errorMessage.set(message);
      },
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
