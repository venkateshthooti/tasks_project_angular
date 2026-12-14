import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [NgStyle, FormsModule],
  selector: 'app-ng-style-attribute-directive',
  styleUrl: './ng-style-attribute-directive.scss',
  templateUrl: './ng-style-attribute-directive.html',
})
export class NgStyleAttributeDirective {

  bgColor = {}

  width = ''
  height = ''
  radius = ''
  color = ''
  circleProperties = {}

  onSuccess() {
    this.bgColor = { 'background-color': 'green', }

  }
  onDanger() {
    this.bgColor = { 'background-color': 'red', }
  }


  onCreatecircle() {

    this.circleProperties = {
      'width': this.addUnit(this.width),
      'height': this.addUnit(this.height),
      'border-radius': this.addPercentage(this.radius),
      'background-color': this.color
    };

  }

  addUnit(value: string): string {

    value = value.trim();
    if (value === '') {
      return '0px';
    }
    if (isNaN(Number(value))) {
      return value;
    }
    return value + 'px';
  }

  addPercentage(value: string) {

    value = value.trim();
    if (value === '') {
      return '0%';
    }
    if (isNaN(Number(value))) {
      return value;
    }
    return value + '%';

  }

  inputWidth = 0

  percentageWidth=0

  onInput() {
    this.percentageWidth = this.inputWidth
  }

}
