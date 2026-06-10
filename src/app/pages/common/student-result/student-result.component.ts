import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { CurrentUser } from '../../../reusable/models/globalInterface';
import { ApiService } from '../../service/api.service';
import { ValidationService } from '../../service/validation.service';

@Component({
  selector: 'app-student-result',
  imports: [
    SelectModule,
    FormsModule,
    IconFieldModule,
    InputTextModule,
    InputIconModule,
    TabsModule,
    CommonModule,
    TagModule
  ],
  providers: [ApiService],
  templateUrl: './student-result.component.html',
  styleUrl: './student-result.component.scss'
})
export class StudentResultComponent {
  filters: any = {}
  StudentList: any[] = [];
  SubjectList: any[] = [];
  filteredList: any[] = [];
  answerSheetList: any[] = [
  ]
  @Output() PageData1: EventEmitter<any> = new EventEmitter;
  @Output() PageState1: EventEmitter<Number> = new EventEmitter;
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
        exam.ExamName.toLowerCase().includes(searchLower) ||
        exam.SubjectName.toLowerCase().includes(searchLower)
      );
    }

    this.filteredList = filtered;
  }

  getAnswerSheet() {
    // https://localhost:44353/api/Exam/getStudentResult?StudentGUID=b0acc20c-7e25-44c6-99a1-fee0abeb438d
    let req = {
      "StudentGUID": this.CurrentUser.UserGUID
    }
    this.apiService.CommonGetService(this.apiService.ExamApi, "getStudentResult", req).subscribe(result => {
      if (result.response._code == "111") {
        this.answerSheetList = result.StudentExamDetail;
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
    this.PageData1.emit(value);
    this.PageState1.emit(type);
  }
}
