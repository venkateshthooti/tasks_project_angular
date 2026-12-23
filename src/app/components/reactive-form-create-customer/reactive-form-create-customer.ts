import { JsonPipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';

@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-reactive-form-create-customer',
  styleUrl: './reactive-form-create-customer.scss',
  templateUrl: './reactive-form-create-customer.html',
})
export class ReactiveFormCreateCustomer implements OnChanges {
  http = inject(HttpClient);

  customerForm: FormGroup = new FormGroup({
    customerId: new FormControl(0),
    customerName: new FormControl(''),
    customerCity: new FormControl(''),
    mobileNo: new FormControl(''),
    email: new FormControl(''),
  });

  @Output() onGetCustomers = new EventEmitter<void>();
  @Output() closeForm = new EventEmitter<void>();

  @Input() customerChildObj: any = {};

  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    debugger;
    
      this.customerForm.setValue(this.customerChildObj);
    
  }
  // ngAfterViewInit(): void {
  //   this.customerForm.setValue(this.customerChildObj)
  // }

  createCustomer() {
    const formValue = this.customerForm.value;
    debugger;
    this.http
      .post('https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer', formValue)
      .subscribe({
        next: (res: any) => {
          debugger;
          if (res.result) {
            alert('Customer craeted successfully');
            this.onGetCustomers.emit();
          } else {
            alert(res.message);
          }
        },
        error: (err: HttpErrorResponse) => {},
      });
  }

  onCloseForm() {
    this.closeForm.emit();
  }

  onUpdatecustomer() {
    const formValue=this.customerForm.value
    debugger
    this.http.put("https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer",formValue).subscribe({
      next:(res:any)=>{
        debugger;
        if (res.result) {
          alert("Updation successfull")
          this.onGetCustomers.emit();
        } else {
          alert(res.message)
        }
      }
    })
  }

  // customerForm = new FormGroup({
  //   customerName: new FormControl('Venkatesh'),

  //   mobileNumbers: new FormArray([new FormControl('9876543210'), new FormControl('8765432109')]),
  // });

  // get mobileNumbers(): FormArray {
  //   return this.customerForm.get('mobileNumbers') as FormArray;
  // }

  // addMobileNumber() {
  //   this.mobileNumbers.push(new FormControl(''));
  // }

  // removeMobileNumber(index: number) {
  //   this.mobileNumbers.removeAt(index);
  // }
}
