import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AssignmentService, CreateAssignmentPayload } from '../core/assignment.service';
import { SignalrService } from '../core/signalr.service';
import { AssignmentProcessedEvent } from '../shared/models';

@Component({
  selector: 'app-teacher-assign',
  templateUrl: './teacher-assign.component.html',
  styleUrls: ['./teacher-assign.component.scss']
})
export class TeacherAssignComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  submitting = false;
  lastResult?: AssignmentProcessedEvent;

  private sub = new Subscription();

  constructor(
    private fb: FormBuilder,
    private assignmentService: AssignmentService,
    private signalr: SignalrService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      classId: [null, [Validators.required, Validators.min(1)]],
      subjectId: [null, [Validators.required, Validators.min(1)]],
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      dueDateUtc: ['', [Validators.required]]
    });

    this.sub.add(
      this.signalr.assignmentProcessed$.subscribe(evt => {
        this.lastResult = evt;
        this.submitting = false;
      })
    );
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    const payload: CreateAssignmentPayload = this.form.value as CreateAssignmentPayload;
    this.assignmentService.createAssignment(payload).subscribe({
      next: () => {},
      error: () => {
        this.submitting = false;
      }
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}


