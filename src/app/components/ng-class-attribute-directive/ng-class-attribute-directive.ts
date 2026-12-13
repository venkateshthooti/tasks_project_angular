import { NgClass } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  imports: [NgClass],
  selector: 'app-ng-class-attribute-directive',
  styleUrl: './ng-class-attribute-directive.scss',
  templateUrl: './ng-class-attribute-directive.html',
})
export class NgClassAttributeDirective {

  div1Class = 'bg-primary'

  div2Class = true
  div3Class = 'bg-success'

  languages: string[] = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'Java'];
  selectedLanguage = ''

  isformVisible = true

  studentList: any[] = [
    { srNo: 1, name: 'Chetan', gender: 'Male', state: 'MH' },
    { srNo: 2, name: 'Punesh', gender: 'Male', state: 'MP' },
    { srNo: 3, name: 'Sahiti', gender: 'Female', state: 'CG' },
    { srNo: 4, name: 'Johar', gender: 'Male', state: 'DL' },
    { srNo: 5, name: 'Aditi', gender: 'Female', state: 'PB' }
  ];

  // isTrSelected=false
  selectedTrIndex = -1

  onTRselect(index: number) {
    // debugger
    this.selectedTrIndex = index

  }
  onClickToggle() {

    this.div2Class = !this.div2Class
  }
  onSuccess() {
    this.div3Class = 'bg-success'
  }
  onDanger() {
    this.div3Class = 'bg-danger'
  }

  onLanguageSelect(language: string) {
    this.selectedLanguage = language
  }

  onAddForm() {
    this.isformVisible = true
  }
  onCloseForm() {
    this.isformVisible = false
  }


}
