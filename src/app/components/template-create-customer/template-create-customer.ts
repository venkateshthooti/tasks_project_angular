import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-template-create-customer',
  styleUrl: './template-create-customer.scss',
  templateUrl: './template-create-customer.html',
})
export class TemplateCreateCustomer {
  http = inject(HttpClient);
  router = inject(Router);

  customerObj: any = {
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  };

  constructor() {
    // const navigation = this.router.getCurrentNavigation();
    // const customerData = navigation?.extras.state?.['customerData'];
    // if (customerData) {
    //   this.customerObj = customerData;
    // }

    // const customerData = history.state.customerData;
    // if (customerData) {
    //   this.customerObj = customerData;
    // }

    // debugger
    const customerData = localStorage.getItem('customerData');
    if (customerData) {
      this.customerObj = JSON.parse(customerData);
    }
    localStorage.removeItem('customerData');
  }

  onCreatecustomer() {
    this.http
      .post('https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer', this.customerObj)
      .subscribe({
        next: (res: any) => {
          if (res.result) {
            alert('Customer craeted successfully');
            this.router.navigateByUrl('/template-form');
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {},
      });
  }

  goBack() {
    this.router.navigateByUrl('/template-form');
  }

  onUpdatecustomer() {
    this.http
      .put('https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer', this.customerObj)
      .subscribe({
        next: (res: any) => {
          if (res.result) {
            alert('updated successfully');
            this.router.navigateByUrl('/template-form');
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {},
      });
  }
  onClear() {
    this.customerObj = {
      customerId: 0,
      customerName: '',
      customerCity: '',
      mobileNo: '',
      email: '',
    };
  }
}
