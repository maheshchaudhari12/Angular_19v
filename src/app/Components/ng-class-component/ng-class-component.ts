import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-class-component',
  imports: [NgClass, FormsModule],
  templateUrl: './ng-class-component.html',
  styleUrl: './ng-class-component.css',
})
export class NgClassComponent {

  divBgColor: string = "";
  isChecked: boolean = false;

  inputValue: string = "";

  addDiv1Color(className: string) {
    this.divBgColor = className;
  }
}
