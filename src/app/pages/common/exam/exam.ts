import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DatePickerModule } from 'primeng/datepicker';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMask, InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { v4 as uuidv4 } from 'uuid';
import { CustomMaxDirective } from '../../../reusable/directive/custom-max.directive';
import { CurrentUser, ExamResponse, ExamType, Question } from '../../../reusable/models/globalInterface';
import { DdIndexPipe } from '../../../reusable/pipes/dd-index.pipe';
import { SearchPage } from '../../../reusable/SearchPage/searchPage';
import { ApiService } from '../../service/api.service';
import { ValidationService } from '../../service/validation.service';
@Component({
  selector: 'app-exam',
  templateUrl: 'exam.html',
  imports: [
    InputTextModule,
    SelectModule,
    CommonModule,
    ButtonModule,
    TextareaModule,
    FormsModule,
    CommonModule,
    SelectModule,
    RadioButtonModule,
    InputGroupModule,
    InputGroupAddonModule,
    ToastModule,
    ChipModule,
    TagModule,
    DdIndexPipe,
    SearchPage,
    DatePickerModule,
    InputMaskModule,
    InputMask,
    CustomMaxDirective,
    ProgressSpinnerModule
  ],
  providers: [ApiService, MessageService, ValidationService],
  styles: `
    ::ng-deep p-datepicker .p-datepicker.p-component.p-inputwrapper.p-inputwrapper-filled {
      width: 100% !important;
    }

    ::ng-deep p-datepicker .p-datepicker .p-datepicker-input {
      width: 100% !important;
    }
  `
})
export class ExamComponent implements OnInit {
  QuestionList: any[] = [];
  GetApiUrl: any = 'GetExamSearch';
  AnswerType: any[] = [];
  answerDefaultvalue: string = '';
  editMode: boolean = false;

  model: any = {
    ExamGUID: '',
    ExamName: '',
    DepartmentGUID: '',
    SubjectGUID: '',
    createdBy: '',
    ExamDate: new Date(),
    ExamMark: '',
    ExamDuration: '00:00',
    ExamMessage: '',
    QuestionList: []
  };
  submodel: any = {
    ExamGUID: '',
    QuestionGUID: '',
    QuestionName: '',
    QuestionMark: '1',
    AnswerTypeGUID: '',
    Options: []
  };
  PageState: number = 1;
  DepartmentList: any[] = [];
  SubjectList: any[] = [];
  progressSpinner: boolean = false;
  constructor(
    public apiService: ApiService,
    public messageService: MessageService,
    public Validation: ValidationService,
    public cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadData();
    this.newForm();
  }

  getBadge() {
    switch (this.PageState) {
      case 1:
        return 'New';
      case 2:
        return 'Edit';
      case 3:
        return 'View';
      default:
        return 'New';
    }
  }

  PageMode(event: number) {
    this.PageState = event;
    this.newForm();
    this.loadData();
  }

  newForm() {
    this.model = {
      ExamGUID: uuidv4(),
      ExamName: '',
      DepartmentGUID: null,
      SubjectGUID: null,
      createdBy: '',
      ExamDate: new Date(),
      ExamMark: '',
      ExamDuration: '01:00',
      ExamMessage: '',
      QuestionList: []
    };
    this.submodel = {
      ExamGUID: this.model.ExamGUID,
      QuestionGUID: uuidv4(),
      QuestionName: '',
      QuestionMark: '1',
      AnswerTypeGUID: this.answerDefaultvalue,
      Options: [
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID },
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID }
      ]
    };
    this.QuestionList = [];
  }

  public get AnswerTypeDefault(): string {
    return this.answerDefaultvalue;
  }

  loadData() {
    this.apiService.GetDropdown('AnswerType').subscribe((result: any) => {
      if (result.response._code == '111') {
        this.AnswerType = result.DropdownList;
        this.answerDefaultvalue = result.DefaultValue;
        this.submodel.AnswerTypeGUID = result.DefaultValue;
      } else {
        this.AnswerType = [];
      }
    });
    this.apiService.GetDropdown('Department').subscribe((result: any) => {
      if (result.response._code == '111') {
        this.DepartmentList = result.DropdownList;
      }
    });
  }

  getsubject(event: any) {
    if (!event) {
      this.SubjectList = [];
      return;
    }
    this.apiService.GetDropdown('Subject', event).subscribe((result: any) => {
      if (result.response._code == '111') {
        this.SubjectList = result.DropdownList;
      }
    });
  }

  subedit(index: any) {
    this.submodel = Object.assign({}, this.QuestionList[index]);
    this.editMode = true;
  }

  addQuestion(form: NgForm) {
    if (this.submodel.QuestionName == '' || this.submodel.QuestionName == null) {
      this.messageService.add({
        severity: 'info',
        summary: 'Failed',
        detail: 'Please Enter the Question Name'
      });
      return;
    } else if (this.submodel.QuestionMark == '' || this.submodel.QuestionMark == '0') {
      this.messageService.add({
        severity: 'info',
        summary: 'Failed',
        detail: 'Please Enter the Question Mark min of 1'
      });
      return;
    } else if (Number(this.submodel.QuestionMark) > 100) {
      this.messageService.add({
        severity: 'info',
        summary: 'Failed',
        detail: 'Question Mark should not Greater than 100'
      });
      return;
    } else if (this.submodel.Options.some((x: any) => x.OptionName == '') && this.getAnswerType()) {
      this.messageService.add({
        severity: 'info',
        summary: 'Failed',
        detail: "Option can't be empty"
      });
      return;
    }
    let i = this.QuestionList.findIndex((x) => x.QuestionGUID == this.submodel.QuestionGUID);
    if (!this.editMode) {
      if (i == -1) {
        let temp = { ...this.submodel };
        temp.ExamGUID = this.model.ExamGUID;
        temp.Options.forEach((ele: any) => {
          ele.QuestionGUID = temp.QuestionGUID;
        });
        this.QuestionList.push(temp);
      }
    } else {
      this.QuestionList[i] = Object.assign({}, this.submodel);
      this.editMode = false;
    }

    this.submodel = {
      ExamGUID: this.model.ExamGUID,
      QuestionGUID: uuidv4(),
      QuestionName: '',
      QuestionMark: '1',
      AnswerTypeGUID: this.AnswerTypeDefault,
      Options: [
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID },
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID }
      ]
    };
    this.cd.detectChanges();
    console.log(' this.submodel', this.QuestionList);
  }

  subclear(form: NgForm) {
    this.submodel = {
      ExamGUID: this.model.ExamGUID,
      QuestionGUID: uuidv4(),
      QuestionName: '',
      QuestionMark: '1',
      AnswerTypeGUID: this.answerDefaultvalue,
      Options: [
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID },
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID }
      ]
    };
  }

  typeChange(value: any) {
    if (value.toLowerCase() == 'choose') {
      this.submodel.Options = [
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID },
        { OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID }
      ];
    } else {
      this.submodel.Options = [];
    }
  }

  getAnswerType() {
    let i = this.AnswerType.find((x) => x.ID == this.submodel.AnswerTypeGUID);
    return this.AnswerType.length != 0 ? i.Value.toLowerCase() == 'choose' : false;
  }

  deleteOption(index: any) {
    if (this.submodel.Options.length == 2) {
      this.messageService.add({ severity: 'info', summary: 'Failed', detail: 'Minimum Two options are needed for this Question ' });
      return;
    }

    this.submodel.Options.splice(index, 1);
  }

  addOption() {
    this.submodel.Options.push({ OptionGUID: uuidv4(), OptionName: '', QuestionGUID: this.submodel.QuestionGUID });
  }

  PageEdit(event: any) {
    let req = { ExamGUID: event['ExamGUID'] };
    this.apiService.CommonGetService(this.apiService.ExamApi, 'GetExamDetail', req).subscribe((result: ExamResponse) => {
      if (result != null) {
        if (result.response._code == '111') {
          this.model = Object.assign({}, result.ExamList[0]);
          this.QuestionList = this.model.QuestionList;
          this.getsubject(this.model.DepartmentGUID);
          console.log('  this.model.ExamDate', this.model.ExamDate);
          const [day, month, year, time] = this.model.ExamDate.split(/[- ]/);
          const newDate = new Date(`${year}-${month}-${day}T${time}`);
          this.model.ExamDate = newDate
          console.log('  this.model.ExamDate', this.model.ExamDate);
        } else {
        }
      }
    });
  }
  SaveExam(form: NgForm) {
    if (this.ExamTotalMark > Number(this.model.ExamMark)) {
      this.messageService.add({
        severity: 'info',
        summary: 'warning',
        detail: 'Question list Mark should greater than Exam Mark',
        life: 1000
      });
      return;
    }
    let CurrentUser: CurrentUser = JSON.parse(sessionStorage.getItem('CurrentUser') || '');
    this.model.QuestionList = [];
    this.model.QuestionList = this.QuestionList;
    this.model.createdBy = CurrentUser.UserGUID;
    this.progressSpinner = true;
    this.model.ExamDate = this.apiService.formatDateHHMM(this.model.ExamDate);
    console.log('model', this.model);
    this.apiService.CrmPostJsonService(this.apiService.ExamApi, 'PostExam', this.model).subscribe((result: ExamResponse) => {
      if (result.response._code == '111') {
        form.resetForm();
        this.progressSpinner = false;
        this.PageState = 0;
        this.messageService.add({ severity: 'success', summary: result.response._Source, detail: result.response._Description, life: 1000 });
      } else {
        this.model.ExamDate = new Date(this.model.ExamDate);
        this.progressSpinner = false;
        this.messageService.add({
          severity: 'info',
          summary: result.response._status,
          detail: result.response._Source,
          life: 1000
        });
      }
    });
  }

  get ExamTotalMark() {
    return this.QuestionList.map((x) => Number(x.QuestionMark) || 0).reduce((sum, num) => sum + num, 0);
  }

  questionDelete(index: any) {
    this.QuestionList.splice(index, 1);
  }

  CommonDelete() {
    /* https://localhost:44353/api/Exam/PostCommonDelete */
    let req = {
      RefName: 'EXAM',
      RefGUID: this.model.ExamGUID
    };
    this.progressSpinner = true;
    this.apiService.CrmPostJsonService(this.apiService.ExamApi, 'PostCommonDelete', req).subscribe((result) => {
      if (result.response._code == '111') {
        this.progressSpinner = false;
        this.PageState = 0;
        this.messageService.add({ severity: 'success', summary: result.response._Source, detail: result.response._Description, life: 1000 });
      } else {
        this.progressSpinner = false;
        this.messageService.add({
          severity: 'info',
          summary: result.response._status,
          detail: result.response._Source,
          life: 1000
        });
      }
    });
  }
}
