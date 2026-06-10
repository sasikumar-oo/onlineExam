import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { CustomMaxDirective } from '../../../reusable/directive/custom-max.directive';
import { ApiService } from '../../service/api.service';
import { StudentResultComponent } from '../student-result/student-result.component';

@Component({
  selector: 'app-student-result-view',
  imports: [
    StudentResultComponent, CommonModule,
    CardModule, FormsModule, TagModule, RadioButtonModule,
    ButtonModule, InputText, CustomMaxDirective, ToastModule
  ],
  templateUrl: './student-result-view.component.html',
  styleUrl: './student-result-view.component.scss',
  providers: [ApiService, MessageService]
})
export class StudentResultViewComponent {
  currentIndex: any = 0;
  pageState: Number = 0;
  AnswerSheetdata: any = {};
  QuestionsList: any[] = [];

  constructor(public apiService: ApiService,
    public messageService: MessageService
  ) {

  }

  get ExamTotalMark() {
    return this.QuestionsList
      .map(x => Number(x.QuestionResultMark) || 0)
      .reduce((sum, num) => sum + num, 0);
  }

  ngOnInit(): void {
    this.currentIndex = 0;
  }

  UpdatePageState(type: Number) {
    this.pageState = type
  }

  PageEdit(event: any) {
    console.log("event", event)
    let req = {
      "AnswerSheetGUID": event.AnswerSheetGUID
    }
    this.apiService.CommonGetService(this.apiService.ExamApi, "getAnswerSheetDetail", req).subscribe(result => {
      if (result.response._code == "111") {
        this.AnswerSheetdata = Object.assign({}, result.AnswerSheetDetails[0])
        this.QuestionsList = this.AnswerSheetdata.Questions;
        this.currentIndex = 0;
      }
      else if (result.response._code == "999") {
        this.messageService.add({ severity: 'danger', summary: 'Error', detail: result.response._Description, life: 1000 })
      } else {
        this.messageService.add({ severity: 'info', summary: 'warning', detail: result.response._Description, life: 1000 })
      }
    })
  }

  nextQuestion() {
    if (this.currentIndex < this.QuestionsList.length - 1) {
      this.currentIndex++
    }
    console.log("this.currentIndex", this.currentIndex)
  }

  PreviousQuestion() {
    if (this.currentIndex != 0) {
      this.currentIndex--
    }
    console.log("this.currentIndex", this.currentIndex)
  }


}


