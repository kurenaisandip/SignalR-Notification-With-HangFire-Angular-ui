export interface AssignmentEvent {
  assignmentId: number;
  title: string;
  dueDate: string | Date;
  classId: number;
  subjectId: number;
}

export interface AssignmentProcessedEvent {
  success: boolean;
  assignmentId?: number;
  classId?: number;
  subjectId?: number;
  error?: string;
}


