import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { v4 as uuidv4 } from 'uuid';
import { CustomMaxDirective } from '../../../reusable/directive/custom-max.directive';
import { ApiService } from '../../service/api.service';
import { StaffAnswerSheetComponent } from '../staff-answer-sheet/staff-answer-sheet.component';

@Component({
    selector: 'app-answersheet-enter-mark',
    imports: [StaffAnswerSheetComponent, CommonModule,
        CardModule, FormsModule, TagModule, RadioButtonModule,
        ButtonModule, InputText, CustomMaxDirective, ToastModule
    ],
    standalone: true,
    templateUrl: './answersheet-enter-mark.component.html',
    styleUrl: './answersheet-enter-mark.component.scss',
    providers: [ApiService, MessageService]
})
export class AnswersheetEnterMarkComponent implements OnInit {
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

    submitResult(form: NgForm) {
        console.log("test", form.form.invalid)
        if (form.form.invalid) {
            this.messageService.add({
                severity: 'info',
                summary: 'warning',
                detail: "Please Enter Mark for Questions", life: 2000
            })
            return;
        }
        if (this.ExamTotalMark > Number(this.AnswerSheetdata.ExamMark)) {
            this.messageService.add({
                severity: 'info',
                summary: 'warning',
                detail: "Total Mark is greater than Exam Mark", life: 2000
            })
            return;
        }
        let data = {
            'ResultGUID': uuidv4(),
            'AnswerSheetGUID': this.AnswerSheetdata.AnswerSheetGUID,
            'UserGUID': this.AnswerSheetdata.UserGUID,
            'ResultMark': this.ExamTotalMark,
            'QuestionsList': this.QuestionsList.map(x => ({
                'QuestionGUID': x.QuestionGUID,
                'QuestionResultMark': x.QuestionResultMark
            }))
        }
        // https://localhost:44353/api/Exam/PostResult

        this.apiService.CrmPostJsonService(this.apiService.ExamApi, "PostResult", data).subscribe(result => {
            if (result.response._code == '111') {
                this.pageState = 0;
                this.messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: result.response._Description, life: 2000
                })
            }
            else {
                this.messageService.add({
                    severity: 'info',
                    summary: 'warning',
                    detail: result.response._Description, life: 2000
                })
            }
        })
        console.log('date', data)
    }
}
