import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormCreateCustomer } from '../reactive-form-create-customer/reactive-form-create-customer';
import { NgClass } from '@angular/common';

@Component({
  imports: [ReactiveFormCreateCustomer, NgClass],
  selector: 'app-reactive-form',
  styleUrl: './reactive-form.scss',
  templateUrl: './reactive-form.html',
})
export class ReactiveForm {
  http = inject(HttpClient);

  // customerListArr: any[] = [];
  customerListArr = signal<any[]>([]);

  isFormVisible: boolean = false;

  customerObj: any = {};
  isNewForm?:boolean;

  constructor() {
    this.getCustomers();
  }

  getCustomers() {
    // debugger;
    this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers').subscribe({
      next: (res: any) => {
        if (res.result) {
          // debugger
          this.customerListArr.set(res.data);
        } else {
          alert(res.message);
        }
      },
      error: (err: HttpErrorResponse) => {},
    });
  }

  showForm() {
    this.isFormVisible = true;
    this.customerObj = {
      customerId: 0,
      customerName: '',
      customerCity: '',
      mobileNo: '',
      email: '',
    };
    this.isNewForm=true
  }

  onCloseForm() {
    this.isFormVisible = false;
  }

  onEdit(customerEditObj: any) {
    debugger;
    this.isFormVisible = true;
    this.customerObj = customerEditObj;
    this.isNewForm=false
  }

  onDelete(custId: number) {

    debugger;
    const isDelete= confirm("Are you sure you want to delete")
    if (isDelete) {
          this.http
      .delete('https://api.freeprojectapi.com/api/CarRentalApp/DeletCustomerById?id=' + custId)
      .subscribe({
        next: (res: any) => {
          debugger;
          if (res.result) {
            alert('Deleted record successfully');
            this.getCustomers();
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {},
      });
  }
    }

}
