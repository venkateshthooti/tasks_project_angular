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
  Validators,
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
    customerName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    customerCity: new FormControl('', [Validators.required, Validators.minLength(3)]),
    mobileNo: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.pattern('^[6-9][0-9]{9}$'),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9._%+]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'),
    ]),
  });

  @Output() onGetCustomers = new EventEmitter<void>();
  @Output() closeForm = new EventEmitter<void>();

  @Input() customerChildObj: any = {};

  @Input() isNewFormChild?: boolean;
  isNewCreate?: boolean;
  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    //debugger;

    this.customerForm.setValue(this.customerChildObj);
    this.isNewCreate = this.isNewFormChild;
  }
  // ngAfterViewInit(): void {
  //   this.customerForm.setValue(this.customerChildObj)
  // }

  createCustomer(customerform: FormGroup) {
    debugger
    customerform.markAllAsTouched()
    if (customerform.valid) {
      const formValue = this.customerForm.value;
      debugger;
      this.http
        .post('https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer', formValue)
        .subscribe({
          next: (res: any) => {
            //debugger;
            if (res.result) {
              alert('Customer craeted successfully');
              this.onClear() 
              this.onGetCustomers.emit();
            } else {
              alert(res.message);
            }
          },
          error: (err: HttpErrorResponse) => {},
        });
    } else {
      alert("Provide all required fields")
    }
  }

  onCloseForm() {
    this.closeForm.emit();
  }

  onUpdatecustomer() {
    const formValue = this.customerForm.value;
    //debugger
    this.http
      .put('https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer', formValue)
      .subscribe({
        next: (res: any) => {
          //debugger;
          if (res.result) {
            alert('Updation successfull');
            this.onGetCustomers.emit();
          } else {
            alert(res.message);
          }
        },
      });
  }

  onClear() {
    debugger;
    const formValue = this.customerForm.value;
    this.customerForm.setValue({
      customerId: 0,
      customerName: '',
      customerCity: '',
      mobileNo: '',
      email: '',
    });
    debugger;
    const formValue1 = this.customerForm.value;

    this.isNewCreate = true;
  }

  // customerForm1 = new FormGroup({
  //   customerName: new FormControl('Venkatesh'),

  //   mobileNumbers: new FormArray([new FormControl('9876543210'), new FormControl('8765432109')]),
  // });

  // get mobileNumbers(): FormArray {
  //   return this.customerForm1.get('mobileNumbers') as FormArray;
  // }

  // addMobileNumber() {
  //   this.mobileNumbers.push(new FormControl(''));
  // }

  // removeMobileNumber(index: number) {
  //   this.mobileNumbers.removeAt(index);
  // }
}
