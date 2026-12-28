import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Loan } from './model/loan';
import { LoanSearch } from './model/loan-search';
import { PaginatedData } from '../core/model/page/PaginatedData';

@Injectable({
  providedIn: 'root',
})
export class LoanService {

  protected readonly http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080/loan';

  getLoans(search: LoanSearch): Observable<PaginatedData<Loan>> {
    return this.http.post<PaginatedData<Loan>>(this.baseUrl, search);
  }

  saveLoan(loan: Loan): Observable<void> {
    const url = loan.id
      ? `${this.baseUrl}/${loan.id}`
      : this.baseUrl;

    return this.http.put<void>(url, loan);
  }

  deleteLoan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}