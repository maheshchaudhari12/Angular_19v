import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './Components/user/user';
import { Header } from "./Components/header/header";
import { DataBinding } from "./Components/data-binding/data-binding";
import { NgIF } from "./Components/ng-if/ng-if";
import { NgFor } from "./Components/ng-for/ng-for";

@Component({
  selector: 'app-root',
  imports: [NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Angular_19v';
}
