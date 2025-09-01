import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { environment } from '../../environments/environment';
import { AssignmentEvent, AssignmentProcessedEvent } from '../shared/models';

@Injectable({ providedIn: 'root' })
export class SignalrService {
  private connection?: HubConnection;

  readonly isConnected$ = new BehaviorSubject<boolean>(false);
  readonly newAssignment$ = new Subject<AssignmentEvent>();
  readonly assignmentProcessed$ = new Subject<AssignmentProcessedEvent>();

  constructor(private zone: NgZone) {}

  connect(options?: { accessTokenFactory?: () => string }): void {
    this.start(options);
  }

  start(options?: { accessTokenFactory?: () => string }): void {
    if (this.connection) {
      return;
    }

    const accessTokenFactory = options?.accessTokenFactory ?? (() => localStorage.getItem('authToken') ?? '');

    this.connection = new HubConnectionBuilder()
      .withUrl(environment.hubUrl, {
        accessTokenFactory,
        withCredentials: environment.withCredentials
      })
      .withAutomaticReconnect([0, 1000, 2000, 5000, 10000])
      .configureLogging(LogLevel.Information)
      .build();

    this.connection.onreconnected(() => {
      this.zone.run(() => this.isConnected$.next(true));
    });
    this.connection.onreconnecting(() => {
      this.zone.run(() => this.isConnected$.next(false));
    });
    this.connection.onclose(() => {
      this.zone.run(() => this.isConnected$.next(false));
    });

    this.connection.on('NewAssignment', (evt: AssignmentEvent) => {
      this.zone.run(() => this.newAssignment$.next(evt));
    });

    this.connection.on('AssignmentProcessed', (evt: AssignmentProcessedEvent) => {
      this.zone.run(() => this.assignmentProcessed$.next(evt));
    });

    this.connection
      .start()
      .then(() => {
        this.zone.run(() => this.isConnected$.next(true));
      })
      .catch(err => {
        console.error('SignalR connection start error:', err);
      });
  }

  stop(): Promise<void> {
    if (!this.connection) {
      return Promise.resolve();
    }
    const conn = this.connection;
    this.connection = undefined;
    return conn.stop().then(() => this.isConnected$.next(false));
  }
}


