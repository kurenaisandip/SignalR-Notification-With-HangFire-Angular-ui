import { Component, OnInit } from '@angular/core';
import { SignalrService } from './core/signalr.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'school-assignments-app';

  constructor(private signalr: SignalrService) {}

  ngOnInit(): void {
    this.signalr.start();
  }
}
