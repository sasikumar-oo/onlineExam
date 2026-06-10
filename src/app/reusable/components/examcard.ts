import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-ExamCard',
  template: `
    <p-card class="exam-card w-full m-5" [styleClass]=" SelectedExamGUID == ExamDetail.ExamGUID?'bg-blue-600':'border'" styleClass="shadow-2  " (click)="GetExam()">
  <ng-template pTemplate="title" >
   <span [ngClass]="SelectedExamGUID == ExamDetail.ExamGUID?'text-white':'text-black'"> {{ExamDetail.ExamName}}</span>
  </ng-template>
  <ng-template pTemplate="content">
    <div class="exam-details">
      <p [style.color]=" SelectedExamGUID == ExamDetail.ExamGUID?'white':'black'"><i class="pi pi-book" [style.color]=" SelectedExamGUID == ExamDetail.ExamGUID?'white':'blue'"></i> {{ExamDetail.SubjectName}}</p>
      <p [style.color]=" SelectedExamGUID == ExamDetail.ExamGUID?'white':'black'"><i class="pi pi-calendar" [style.color]=" SelectedExamGUID == ExamDetail.ExamGUID?'white':'blue'"></i> {{ExamDetail.ExamDate}}</p>
      <p [style.color]=" SelectedExamGUID == ExamDetail.ExamGUID?'white':'black'"><i class="pi pi-clock" [style.color]=" SelectedExamGUID == ExamDetail.ExamGUID?'white':'blue'"></i> {{ExamDetail.ExamDuration}}</p>
    </div>
  </ng-template>
</p-card>
    `,
  styles: `

.exam-card {
  width: 100%;
  max-width: 400px;
  margin: 10px;
  padding: 10px;
  border-radius: 8px; /* Rounded corners */



  .exam-details {
    font-size: 14px;
    color: #e6e6e6;

    p {
      margin: 5px 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    i {
      color: #007bff;
    }
  }
}
`,
  imports: [CardModule, CommonModule]
})

export class ExamCard implements OnInit, OnChanges {
  @Input() ExamDetail: any = {};
  @Input() SelectedExamGUID: any = {};
  @Output() SelectExam: EventEmitter<any> = new EventEmitter();
  constructor() { }


  ngOnInit() { }
  ngOnChanges(changes: SimpleChanges): void {
  }

  GetExam() {
    this.SelectExam.emit(this.ExamDetail)
  }
}
