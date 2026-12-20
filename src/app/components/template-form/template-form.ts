import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-template-form',
  styleUrl: './template-form.scss',
  templateUrl: './template-form.html',
})
export class TemplateForm {
  http = inject(HttpClient);
  customerList = signal<any[]>([]);

  router = inject(Router);

  constructor() {
    this.getCustomers();
  }

  getCustomers() {
    this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers').subscribe({
      next: (res: any) => {
        if (res.result) {
          this.customerList.set(res.data);
        } else {
        }
      },
      error: (err: HttpErrorResponse) => {},
    });
  }

  navigateCustomer() {
    this.router.navigateByUrl('/template-create-customer');
  }

  onEdit(customer: any) {
    // this.router.navigateByUrl('/template-create-customer', {
    //   state: {
    //     customerData: customer,
    //   },
    // });

    // debugger
    localStorage.setItem('customerData',JSON.stringify(customer))
     this.router.navigateByUrl('/template-create-customer');

  }

   onDelete(id:number){
    this.http.delete("https://api.freeprojectapi.com/api/CarRentalApp/DeletCustomerById?id="+id).subscribe({
      next:(res:any)=>{
        if (res.result) {
          alert("Deleted successfully")
            this.getCustomers()
        } else {
          alert(res.message)
        }
      }
    })
  }


}
