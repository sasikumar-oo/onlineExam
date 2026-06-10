import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { ExamCard } from '../../../reusable/components/examcard';
import { CurrentUser } from '../../../reusable/models/globalInterface';
import { ApiService } from '../../service/api.service';
import { ValidationService } from '../../service/validation.service';

@Component({
  selector: 'app-exam-list',
  templateUrl: 'examlist.html',
  imports: [CommonModule, ExamCard, CardModule, MessageModule],
  providers: [ApiService, ValidationService],
  styleUrl: 'examlist.scss'
})

export class examListComponent implements OnInit {
  ExamList: any[] = [

  ]
  isAllowed: number = 0;
  currentDate = new Date();

  SelectExamGUID: any;
  constructor(public router: Router, public apiService: ApiService, public validation: ValidationService) { }

  ngOnInit() {
    this.getExam();
  }

  SelectedExam(event: any) {
    this.SelectExamGUID = event;
  }

  checkExamTime() {
    const now = new Date();
    const extraTime = 15 * 60 * 1000; // 15 minutes in milliseconds

    console.log("now", now)
    console.log("this.SelectExamGUID.ExamDate", this.SelectExamGUID)
    console.log("now < this.SelectExamGUID.ExamDate", now < this.SelectExamGUID.ExamDate)
    this.SelectExamGUID.ExamDate = this.validation.parseCustomDate(this.SelectExamGUID.ExamDate)
    const examEndTime = new Date(this.SelectExamGUID.ExamDate.getTime() + extraTime);
    console.log("examEndTime", examEndTime)

    if (now < this.SelectExamGUID.ExamDate) {
      this.isAllowed = 0; // Exam not started
    } else if (now >= this.SelectExamGUID.ExamDate && this.SelectExamGUID.ExamDate <= examEndTime) {
      this.isAllowed = 1; // Exam ongoing
    } else {
      this.isAllowed = 2; // Exam expired
    }
  }

  getExam() {
    let currentUser: CurrentUser = JSON.parse(sessionStorage.getItem('CurrentUser') || "")
    let req = {
      "DepartementGUID": currentUser.DepartmentGUID,
      "USerGUID": currentUser.UserGUID
    }
    this.apiService.CommonGetService(this.apiService.ExamApi, "GetExamByDepartement", req).subscribe((result: any) => {
      if (result.response._code == '111') {
        this.ExamList = result.detail;
        this.ExamList.forEach(element => {
        });
      }
    })
  }

  StartExam() {
    this.router.navigate(['/AnswerSheet'], { queryParams: { 'ExamGUID': this.SelectExamGUID.ExamGUID } })
    sessionStorage.setItem('Exam', JSON.stringify(this.SelectExamGUID))
  }
}
