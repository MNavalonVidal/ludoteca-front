import { Injectable, inject } from '@angular/core'
import { Observable, of } from 'rxjs';
import { Customer } from './model/customer';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CustomerService { 

    protected readonly http = inject(HttpClient);

    private baseUrl = 'http://localhost:8080/customer';

    getCustomers(): Observable<Customer[]> {
        return this.http.get<Customer[]>(this.baseUrl);
    }

    saveCustomer(category: Customer): Observable<Customer> {
        const { id } = category;
        const url = id ? `${this.baseUrl}/${id}` : this.baseUrl;
        return this.http.put<Customer>(url, category);
    }

    deleteCustomer(idCategory : number): Observable<any> { 
        return this.http.delete(`${this.baseUrl}/${idCategory}`);
    } 
}
