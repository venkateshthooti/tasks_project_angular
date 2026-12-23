import { JsonPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, inject, ViewChild, viewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule, JsonPipe],
  selector: 'app-template-create-customer',
  styleUrl: './template-create-customer.scss',
  templateUrl: './template-create-customer.html',
})
export class TemplateCreateCustomer implements AfterViewInit {
  http = inject(HttpClient);
  router = inject(Router);

  customerObj: any = {
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  };

  @ViewChild('customerName') customerName!: NgModel;

  isSubmitted:boolean=false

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

  ngAfterViewInit(): void {
    // setTimeout(() => {
    //   console.log('NgModel errors:', this.customerName.errors);
    //   console.log('Control errors:', this.customerName.control.errors);
    //   console.log('Touched:', this.customerName.touched);
    //   console.log('Invalid:', this.customerName.invalid);
    // });
  }

  onCreatecustomer(customerform: NgForm) {
    this.isSubmitted=true
    
    if (customerform.valid) {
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
    } else {
      alert("Please fill all required fields")
    }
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
