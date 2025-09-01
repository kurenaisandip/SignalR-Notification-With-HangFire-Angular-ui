import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { AssignmentEvent } from '../shared/models';
import { SignalrService } from '../core/signalr.service';

@Component({
  selector: 'app-student-feed',
  templateUrl: './student-feed.component.html',
  styleUrls: ['./student-feed.component.scss']
})
export class StudentFeedComponent implements OnInit, OnDestroy {
  assignments: AssignmentEvent[] = [];
  isConnected = false;

  private sub = new Subscription();

  constructor(private signalr: SignalrService) {}

  ngOnInit(): void {
    this.sub.add(
      this.signalr.isConnected$.subscribe(v => (this.isConnected = v))
    );

    this.sub.add(
      this.signalr.newAssignment$.subscribe(evt => {
        // newest first
        this.assignments = [evt, ...this.assignments];
      })
    );
  }

  trackByAssignmentId(_: number, item: AssignmentEvent) {
    return item.assignmentId;
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}


