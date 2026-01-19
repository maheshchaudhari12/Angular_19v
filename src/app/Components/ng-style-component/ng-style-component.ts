import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-ng-style-component',
  imports: [NgStyle, FormsModule],
  templateUrl: './ng-style-component.html',
  styleUrl: './ng-style-component.css',
})
export class NgStyleComponent {

  Div1BgColor: string = '';

  isChecked: boolean = false;

  addDiv1Color(color: string) {
    this.Div1BgColor = color;
  }

  MyCss: any = {
    'background-color': 'pink',
    'width': '200px',
    'height': '300px'
  };

}
