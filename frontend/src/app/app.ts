import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ModeSwitcher } from './mode-switcher/mode-switcher';
import { State } from './state';
import { Dashboard } from './dashboard/dashboard';
import { PageManual } from './page-manual/page-manual';
import { TEXT } from './text';

@Component({
  selector: 'app-root',
  imports: [ModeSwitcher, Dashboard, PageManual],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  state = inject(State);

  textRows = TEXT.split('\n');

}
