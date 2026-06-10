import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';
import { CurrentUser } from '../../../reusable/models/globalInterface';
import { ApiService } from '../../service/api.service';
import { ValidationService } from '../../service/validation.service';

@Component({
  selector: 'app-staff-answer-sheet',
  imports: [
    SelectModule,
    FormsModule,
    IconFieldModule,
    InputTextModule,
    InputIconModule,
    TabsModule,
    CommonModule
  ],
  providers: [ApiService],
  templateUrl: './staff-answer-sheet.component.html',
  styleUrl: './staff-answer-sheet.component.scss'
})
export class StaffAnswerSheetComponent implements OnInit {
  filters: any = {}
  StudentList: any[] = [];
  SubjectList: any[] = [];
  filteredList: any[] = [];
  answerSheetList: any[] = [
  ]
  @Output() PageData: EventEmitter<any> = new EventEmitter;
  @Output() PageState: EventEmitter<Number> = new EventEmitter;
  CurrentUser!: CurrentUser;
  constructor(public apiService: ApiService, public validationService: ValidationService) {

  }
  ngOnInit(): void {
    this.CurrentUser = JSON.parse(sessionStorage.getItem("CurrentUser") || "")
    this.loadData();
    this.getAnswerSheet()

  }

  loadData() {
    this.apiService.GetDropdown('Students', this.CurrentUser.DepartmentGUID).subscribe((result: any) => {
      if (result.response._code == "111") {
        this.StudentList = result.DropdownList;
      }
    })
    this.apiService.GetDropdown('Subject', this.CurrentUser.DepartmentGUID).subscribe((result: any) => {
      if (result.response._code == "111") {
        this.SubjectList = result.DropdownList;
      }
    })
  }

  filterDatastudent() {
    if (this.filters.student) {
      this.filteredList = this.answerSheetList.filter(x => x.UserGUID == this.filters.student)

    }
    else {
      this.filteredList = this.answerSheetList
    }
    console.log("filterList", this.filteredList)
    this.filters.subject = null;
    this.filters.searchText = "";
  }
  filterDatasubject() {
    if (this.filters.subject) {
      this.filteredList = this.answerSheetList.filter(x => x.SubjectGUID == this.filters.subject)

    }
    else {
      this.filteredList = this.answerSheetList
    }
    console.log("filterList", this.filteredList)
    this.filters.student = null;
    this.filters.searchText = "";
  }

  filterDataInput() {
    let filtered = this.answerSheetList;
    this.filters.subject = null;

    this.filters.student = null;
    // Search filter for student name, exam title, and subject
    if (this.filters.searchText.trim()) {
      const searchLower = this.filters.searchText.toLowerCase();
      filtered = this.answerSheetList.filter(exam =>
        exam.UserName.toLowerCase().includes(searchLower) ||
        exam.ExamName.toLowerCase().includes(searchLower) ||
        exam.SubjectName.toLowerCase().includes(searchLower)
      );
    }

    this.filteredList = filtered;
  }

  getAnswerSheet() {
    /* https://localhost:44353/api/Exam/getAnswerSheetList?
    DepartmentGUID=6cb95e73-d2e9-4f72-9473-cd75f06859d3&UserGUID=6966ef65-cf03-4639-a8fb-5bb2764807f5 */
    let req = {
      "DepartmentGUID": this.CurrentUser.DepartmentGUID,
      "UserGUID": this.CurrentUser.UserGUID
    }
    this.apiService.CommonGetService(this.apiService.ExamApi, "getAnswerSheetList", req).subscribe(result => {
      if (result.response._code == "111") {
        this.answerSheetList = result.StaffExamDetail;
        this.filteredList = this.answerSheetList;

        this.answerSheetList.forEach(ele => {
          ele.ExamDate = this.validationService.parseCustomDate(ele.ExamDate)
        })
      }
      else {
        this.answerSheetList = [];
        this.filteredList = this.answerSheetList;
      }
    })
  }

  PassData(value: any, type: number) {
    this.PageData.emit(value);
    this.PageState.emit(type);
  }
}
