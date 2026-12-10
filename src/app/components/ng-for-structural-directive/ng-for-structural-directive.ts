import { NgIf, NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, NgIf, NgClass],
  selector: 'app-ng-for-structural-directive',
  styleUrl: './ng-for-structural-directive.scss',
  templateUrl: './ng-for-structural-directive.html',
})
export class NgForStructuralDirective {

  newCity: string = ''
  cityList: string[] = []
  errorMessage = ''

  languages: string[] = ["Html", "Css", "Javascript", "Angular", "React", "Java"]
  selectedLanguage: string = ''

  inputNumber: string = '';
  tableArray: string[] = [];
  cityList1: string[] = [
    'Hyderabad',
    'Bangalore',
    'Chennai',
    'Mumbai',
    'Delhi',
    'Pune',
    'Vijayawada',
    'Visakhapatnam'
  ];

  fromStation: string = '';
  toStation: string = '';

  pageList = [
    { pageUrl: 'https://voidchetan.github.io/voidchetan/angular/ngIf.html', linkText: 'ngIf' },
    { pageUrl: 'https://voidchetan.github.io/voidchetan/angular/ngfor.html', linkText: 'ngFor' },
    { pageUrl: 'https://voidchetan.github.io/voidchetan/angular/ngclass.html', linkText: 'ngClass' },
    { pageUrl: 'https://voidchetan.github.io/voidchetan/angular/ngStyle.html', linkText: 'ngStyle' },
    { pageUrl: 'https://voidchetan.github.io/voidchetan/angular/forms.html', linkText: 'Forms' }
  ];


  stateArray = [
    { stateId: 1, stateName: 'Telangana' },
    { stateId: 2, stateName: 'Andhra Pradesh' },
    { stateId: 3, stateName: 'Karnataka' },
    { stateId: 4, stateName: 'Tamil Nadu' },
    { stateId: 5, stateName: 'Maharashtra' }
  ];

  cityArray = [
    { cityId: 101, cityName: 'Hyderabad', stateId: 1 },
    { cityId: 102, cityName: 'Warangal', stateId: 1 },
    { cityId: 103, cityName: 'Karimnagar', stateId: 1 },

    { cityId: 201, cityName: 'Vijayawada', stateId: 2 },
    { cityId: 202, cityName: 'Visakhapatnam', stateId: 2 },
    { cityId: 203, cityName: 'Guntur', stateId: 2 },

    { cityId: 301, cityName: 'Bangalore', stateId: 3 },
    { cityId: 302, cityName: 'Mysore', stateId: 3 },

    { cityId: 401, cityName: 'Chennai', stateId: 4 },
    { cityId: 402, cityName: 'Coimbatore', stateId: 4 },

    { cityId: 501, cityName: 'Mumbai', stateId: 5 },
    { cityId: 502, cityName: 'Pune', stateId: 5 }
  ];

  selectedStaetId: number = 0
  newCityList: any[] = []

  selectedCityId: number = 0
  selectedCityIndex: number = 0

  onStateSelect() {
    const newCityArray = this.cityArray.filter(citylst => citylst.stateId == this.selectedStaetId)
    this.newCityList = newCityArray

  }
  onCitySelect() {
    this.selectedCityIndex = this.newCityList.findIndex(
      city => city.cityId == this.selectedCityId
    ) + 1;
  }
  onPrintTable() {

    if (this.inputNumber.trim() === '' || Number(this.inputNumber) === 0 || isNaN(Number(this.inputNumber))) {
      alert("Enter a valid number");
      return;
    }

    this.tableArray = [];

    for (let index = 1; index <= 10; index++) {
      this.tableArray.push(
        `${this.inputNumber} * ${index} = ${Number(this.inputNumber) * index}`
      );
    }
  }

  onSelectlanguage(language: string) {
    this.selectedLanguage = language
  }
  onAddCity() {
    // debugger
    // this.cityList.filter(city=>city==this.newCity)
    // this.cityList.push(this.newCity)
    // this.newCity=''

    this.errorMessage = ''

    if (!this.newCity.trim()) {
      this.errorMessage = "Please enter valid city"
      return
    }

    let cityExists = false;

    for (let city of this.cityList) {
      if (city.toLowerCase().trim() == this.newCity.toLowerCase().trim()) {
        cityExists = true

        break
      }

    }

    if (cityExists) {
      this.errorMessage = 'City already present';
      return;
    }

    this.cityList.push(this.newCity.trim());

    this.newCity = '';

  }
}
