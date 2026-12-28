import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Loan } from '../model/loan';
import { LoanService } from '../loan';
import { Pageable } from '../../core/model/page/Pageable';

import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';

import { GameService } from '../../game/game';
import { CustomerService } from '../../customer/customer';
import { Game } from '../../game/model/game';
import { Customer } from '../../customer/model/customer';

import { MatDialog } from '@angular/material/dialog';
import { LoanEdit } from '../loan-edit/loan-edit';
import { DialogConfirmation } from '../../core/dialog-confirmation/dialog-confirmation';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
  ],
  templateUrl: './loan-list.html',
  styleUrl: './loan-list.scss',
})
export class LoanList implements OnInit {
  protected readonly loanService = inject(LoanService);
  protected readonly gameService = inject(GameService);
  protected readonly customerService = inject(CustomerService);
  protected readonly dialog = inject(MatDialog);

  games: Game[] = [];
  customers: Customer[] = [];

  selectedGameId: number | null = null;
  selectedCustomerId: number | null = null;
  selectedDate: Date | null = null;

  dataSource = new MatTableDataSource<Loan>();

  displayedColumns: string[] = ['id', 'game', 'customer', 'startDate', 'endDate', 'action'];

  pageNumber = 0;
  pageSize = 5;
  totalElements = 0;

  ngOnInit(): void {
    this.loadPage();

    this.gameService.getGames().subscribe((games) => {
      this.games = games;
    });

    this.customerService.getCustomers().subscribe((customers) => {
      this.customers = customers;
    });
  }

  loadPage(event?: PageEvent): void {
    if (event) {
      this.pageNumber = event.pageIndex;
      this.pageSize = event.pageSize;
    }

    const pageable: Pageable = {
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      sort: [
        {
          property: 'id',
          direction: 'ASC',
        },
      ],
    };

    // Convertir la fecha al formato que espera Spring Boot
    let date: string | null = null;

    if (this.selectedDate) {
      const year = this.selectedDate.getFullYear();
      const month = String(this.selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(this.selectedDate.getDate()).padStart(2, '0');

      date = `${year}-${month}-${day}`;
    }

    this.loanService
      .getLoans({
        gameId: this.selectedGameId,
        customerId: this.selectedCustomerId,
        date: date,
        pageable: pageable,
      })
      .subscribe({
        next: (data) => {
          this.dataSource.data = data.content;
          this.totalElements = data.totalElements;
        },
        error: (err) => {
          console.error('Error al cargar préstamos:', err);
        },
      });
  }

  applyFilters(): void {
    this.pageNumber = 0;
    this.loadPage();
  }

  cleanFilters(): void {
    this.selectedGameId = null;
    this.selectedCustomerId = null;
    this.selectedDate = null;
    this.pageNumber = 0;
    this.loadPage();
  }

  createLoan(): void {
    const dialogRef = this.dialog.open(LoanEdit, {
      width: '500px',
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPage();
      }
    });
  }

  editLoan(loan: Loan): void {
    const dialogRef = this.dialog.open(LoanEdit, {
      width: '500px',
      data: { loan },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPage();
      }
    });
  }

  deleteLoan(loan: Loan): void {
    const dialogRef = this.dialog.open(DialogConfirmation, {
      data: {
        title: 'Eliminar préstamo',
        description: '¿Seguro que quieres eliminar este préstamo?',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loanService.deleteLoan(loan.id!).subscribe({
          next: () => {
            this.loadPage();
          },
          error: (err) => {
            console.error('Error al eliminar el préstamo:', err);
          },
        });
      }
    });
  }
}
