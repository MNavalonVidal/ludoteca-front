import { Component, inject, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Customer } from '../model/customer';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CustomerService } from '../customer';
import { MatDialog } from '@angular/material/dialog';
import { CustomerEdit } from '../customer-edit/customer-edit';
import { DialogConfirmation } from '../../core/dialog-confirmation/dialog-confirmation';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    CommonModule
  ],

  templateUrl: './customer-list.page.html',
  styleUrl: './customer-list.page.scss'
})
export class CustomerListPage implements OnInit {
  protected readonly customerService = inject(CustomerService);
  protected readonly dialog = inject(MatDialog);

  dataSource = new MatTableDataSource<Customer>();
  displayedColumns: string[] = ['id', 'name', 'action'];

  loadData(): void {
    this.customerService.getCustomers().subscribe(
      customers => this.dataSource.data = customers
    );
  }

  ngOnInit(): void {
    this.loadData();
  }

  createCustomer() {
    const dialogRef = this.dialog.open(CustomerEdit, {
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;
      this.loadData();
    });
  }

  editCustomer(customer: Customer) {
    const dialogRef = this.dialog.open(CustomerEdit, {
      data: { customer }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;
      this.loadData();
    });
  }

  deleteCustomer(customer: Customer): void {
    const dialogRef = this.dialog.open(DialogConfirmation, {
      data: { title: "Eliminar cliente", description: "Atención si borra el cliente se perderán sus datos.<br> ¿Desea eliminar el cliente?" }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.customerService.deleteCustomer(customer.id).subscribe({
          next: () => {
            this.loadData();
          },
          error: () => {
            alert('No se puede eliminar el cliente porque tiene préstamos asociados');
          }
        });
      }
    });
  }
}
