import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  firstName: string = "Mahesh";
  rollNo: number = 12;
  isActive: boolean = true;
  currentDate: Date = new Date();
  myPlaceholder: string = "Enter your name";
  selectedCity: string = "";

  constructor() {
    console.log(this.firstName)

    this.isActive = false;
    console.log(this.isActive)
  }

  showWelcomeMessage() {
    alert("welcome to angular 19v");
  }

  onCityChange() {
    alert("city change")
  }
}
