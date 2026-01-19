import { Component } from '@angular/core';
import { User } from './Components/user/user';
import { Header } from "./Components/header/header";
import { DataBinding } from "./Components/data-binding/data-binding";
import { NgIF } from "./Components/ng-if/ng-if";
import { NgFor } from "./Components/ng-for/ng-for";
import { NgClassComponent } from './Components/ng-class-component/ng-class-component';
import { NgStyleComponent } from "./Components/ng-style-component/ng-style-component";

@Component({
  selector: 'app-root',
  imports: [NgStyleComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Angular_19v';
}
