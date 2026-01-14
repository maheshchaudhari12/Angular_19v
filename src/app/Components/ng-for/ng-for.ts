import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for',
  imports: [],
  templateUrl: './ng-for.html',
  styleUrl: './ng-for.css',
})
export class NgFor {

  city: string[] = ["Pune", "Nagupr", "Thane", "Jaipur", "Nashik"]

  employeeArray: any[] = [
    { empId: 101, name: "aaa", city: "Pune", contactNo: 123123123 },
    { empId: 102, name: "bbb", city: "Nagupr", contactNo: 123126663 },
    { empId: 103, name: "ccc", city: "Pune", contactNo: 123156123 },
    { empId: 104, name: "ddd", city: "Jaipur", contactNo: 123145123 }
  ]
}
