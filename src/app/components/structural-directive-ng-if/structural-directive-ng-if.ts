import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, NgIf],
  selector: 'app-structural-directive-ng-if',
  styleUrl: './structural-directive-ng-if.scss',
  templateUrl: './structural-directive-ng-if.html',
})
export class StructuralDirectiveNgIf {

  selectedRadio: string = ''

  mobiles: string[] = ["samsung", "sony", "motorola", "micromax"]
  laptops: string[] = ["hp", "lenova", "dell"]
  camera: string[] = ["philips", "sony"]
  stateList: string[] = ["Maharastra", "telangana", "ap", "kerala", "other"]
  cityList: string[] = ["Hyderabad", "bengalore", "chennai", "pune", "other"]

  selectedvalue: string = ''



  firstName: string = ''
  lastName: string = ''
  fullName: string = ''

  selectedstate: string = ''
  selectedCity: string = ''

  selectedCheckBox: string = ""

  submitted: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  otherState: string = '';
  otherCity: string = '';

  teacherSubjects: string = '';
  teacherEducation: string = '';
  teacherAge: string = '';

  sports: string = '';
  height: string = '';
  weight: string = '';

  instruments: string = '';
  achievements: string = '';

  studentList = [
    { name: 'John Doe', age: 25, attendance: 80, gender: 'M', isIndian: true },
    { name: 'Jane Smith', age: 30, attendance: 30, gender: 'F', isIndian: false },
    { name: 'Amit Patel', age: 28, attendance: 70, gender: 'M', isIndian: true },
    { name: 'Linda Brown', age: 51, attendance: 90, gender: 'F', isIndian: false },
    { name: 'Ravi Singh', age: 35, attendance: 85, gender: 'M', isIndian: true }
  ];

  onSelectMobiles() {
    this.selectedvalue = 'mobile'

  }
  onSelectLaptop() {
    this.selectedvalue = 'laptop'
  }
  onSelectCamera() {
    this.selectedvalue = 'camera'
  }

  onFullName() {
    this.fullName = this.firstName + " " + this.lastName
  }

  submitForm() {
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.firstName?.trim() ||
      !this.lastName?.trim() ||
      !this.selectedstate ||
      !this.selectedCity ||
      (this.selectedstate === 'other' && !this.otherState.trim()) ||
      (this.selectedCity === 'other' && !this.otherCity.trim()) ||
      !this.selectedCheckBox
    ) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    if (this.selectedCheckBox === 'Teacher' &&
      (!this.teacherSubjects.trim() ||
        !this.teacherEducation.trim() ||
        !this.teacherAge.trim())) {
      this.errorMessage = 'Please fill all Teacher details';
      return;
    }

    if (this.selectedCheckBox === 'Sport' &&
      (!this.sports.trim() ||
        !this.height.trim() ||
        !this.weight.trim())) {
      this.errorMessage = 'Please fill all Sport details';
      return;
    }

    if (this.selectedCheckBox === 'Musician Person' &&
      (!this.instruments.trim() ||
        !this.achievements.trim())) {
      this.errorMessage = 'Please fill all Musician details';
      return;
    }

    this.successMessage = 'Form submitted successfully!';
  }

}
