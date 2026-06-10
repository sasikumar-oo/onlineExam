import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { ConfirmationService, MessageService } from "primeng/api";
import { ButtonModule } from 'primeng/button';
import { ButtonGroupModule } from "primeng/buttongroup";
import { CardModule } from "primeng/card";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { FloatLabelModule } from 'primeng/floatlabel';
import { FluidModule } from "primeng/fluid";
import { InputIconModule } from "primeng/inputicon";
import { InputTextModule } from "primeng/inputtext";
import { MessageModule } from "primeng/message";
import { SelectModule } from "primeng/select";
import { StyleClassModule } from "primeng/styleclass";
import { TableModule } from "primeng/table";
import { TagModule } from "primeng/tag";
import { TextareaModule } from "primeng/textarea";
import { ToastModule } from "primeng/toast";
import { v4 as uuidv4 } from 'uuid';
import { Department, DepartmentResponse, SubjectList } from "../../../reusable/models/globalInterface";
import { SearchPage } from "../../../reusable/SearchPage/searchPage";
import { ApiService } from "../../service/api.service";
import { ValidationService } from "../../service/validation.service";

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [
    CardModule,
    ButtonModule,
    SearchPage,
    StyleClassModule,
    CommonModule,
    TagModule,
    FormsModule,
    InputIconModule,
    InputTextModule,
    FluidModule,
    ButtonModule,
    SelectModule,
    FormsModule,
    TextareaModule,
    FloatLabelModule,
    ButtonGroupModule,
    TableModule,
    ConfirmDialogModule,
    MessageModule,
    ToastModule,
    TextareaModule
  ],
  providers: [ApiService, MessageService, ConfirmationService, ValidationService],
  templateUrl: 'department.html',
  styles: ``
})

export class departmentComponent {
  PageState: number = 1;
  editMode: boolean = false;
  model: Department = {
    DepartmentGUID: uuidv4(),
    DepartmentName: "",
    SemesterNumber: "",
    DepartmentDescription: "",
    SubjectList: []
  }
  subModel: SubjectList = {
    SubjectGUID: uuidv4(),
    SubjectName: "",
    DepartmentGUID: "",
    SubjectDescription: ""
  }
  pageGridList: SubjectList[] = [];

  GetApiUrl: string = 'GetDepartment';
  constructor(
    public apiService: ApiService,
    private messageService: MessageService,
    public confirmationService: ConfirmationService,
    public Validation: ValidationService
  ) { }

  getBadge() {
    switch (this.PageState) {
      case 1:
        return 'New'
      case 2:
        return 'Edit'
      case 3:
        return 'View'
      default:
        return 'New'
    }
  }

  PageMode(event: number) {
    this.PageState = event;
    this.newform();
  }

  newform() {
    this.model = {
      DepartmentGUID: uuidv4(),
      DepartmentName: "",
      SemesterNumber: "",
      DepartmentDescription: "",
      SubjectList: []
    }
    this.subModel = {
      SubjectGUID: uuidv4(),
      SubjectName: "",
      DepartmentGUID: "",
      SubjectDescription: ""
    }
    this.pageGridList = [];
  }

  PageEdit(event: any) {
    let req = {
      DepartmentGUID: event['DepartmentGUID']
    }
    this.apiService.CommonGetService(this.apiService.AdminApi, "GetDepartmentList", req).subscribe((result: DepartmentResponse) => {
      if (result.response._code == "111") {
        this.model = Object.assign({}, result.DepartmentList[0])
        this.pageGridList = this.model.SubjectList;
      }
      else {
        this.messageService.add({ severity: 'danger', summary: 'Error', detail: result.response._Description, life: 1000 })
      }
    })
  }

  onSubmit(form: NgForm) {
    this.model.SubjectList = [];
    this.model.SubjectList = this.pageGridList;
    console.log("model", this.model)
    this.apiService.CrmPostJsonService(this.apiService.AdminApi, "PostDepartmentList", this.model).subscribe((result: any) => {
      if (result.response._code == "111") {
        form.resetForm();
        this.PageState = 0;
        this.messageService.add({ severity: 'success', summary: 'Success', detail: result.response._Description, life: 1000 })
      } else if (result.response._code == "999") {
        this.messageService.add({ severity: 'danger', summary: 'Error', detail: result.response._Description, life: 1000 })
      } else {
        this.messageService.add({ severity: 'info', summary: 'warning', detail: result.response._Description, life: 1000 })
      }
    }, (err) => {
      this.messageService.add({ severity: 'info', summary: 'warning', detail: err, life: 1000 })
    })
  }

  SubformSubmit(form: NgForm) {
    let i = this.pageGridList.findIndex(x => x.SubjectGUID == this.subModel.SubjectGUID);
    if (!this.editMode) {
      if (i == -1) {
        let temp = { ... this.subModel }
        temp.DepartmentGUID = this.model.DepartmentGUID
        this.pageGridList.push(temp)
      } else {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Subject already Added', life: 1000 })
      }
    } else {
      this.pageGridList[i] = Object.assign({}, this.subModel)
      this.editMode = false
    }
    form.resetForm()
    this.subModel = {
      SubjectGUID: uuidv4(),
      SubjectName: "",
      DepartmentGUID: "",
      SubjectDescription: ""
    }
  }
  subEdit(loop: SubjectList) {
    this.subModel = Object.assign({}, loop)
    this.editMode = true;
  }
  subclear(form: NgForm) {
    form.resetForm()

    this.subModel = {
      SubjectGUID: uuidv4(),
      SubjectName: "",
      DepartmentGUID: "",
      SubjectDescription: ""
    }
  }

  Clear(form: NgForm) {
    form.resetForm()
    this.model = {
      DepartmentGUID: uuidv4(),
      DepartmentName: "",
      SemesterNumber: "",
      DepartmentDescription: "",
      SubjectList: []
    }
    this.pageGridList = [];
  }

  confirm2(event: Event, index: SubjectList) {
    let i = this.pageGridList.findIndex(x => x.SubjectGUID == index.SubjectGUID);
    console.log("ConfirmationService", index)
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Do you want to delete this record?',
      header: 'Confirmation',
      icon: 'pi pi-info-circle',
      rejectLabel: 'Cancel',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Delete',
        severity: 'danger',
      },

      accept: () => {
        this.pageGridList.splice(i, 1);
        this.messageService.add({ severity: 'success', summary: 'Confirmed', detail: 'Record deleted' });
      },
      reject: () => {
        this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
      },
    });
  }
}
