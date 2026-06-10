import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { ConfirmationService, MessageService } from "primeng/api";
import { AvatarModule } from "primeng/avatar";
import { ButtonModule } from 'primeng/button';
import { ButtonGroupModule } from "primeng/buttongroup";
import { CardModule } from "primeng/card";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { DatePickerModule } from "primeng/datepicker";
import { FloatLabelModule } from 'primeng/floatlabel';
import { FluidModule } from "primeng/fluid";
import { ImageModule } from "primeng/image";
import { InputIconModule } from "primeng/inputicon";
import { InputTextModule } from "primeng/inputtext";
import { MessageModule } from "primeng/message";
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SelectModule } from "primeng/select";
import { StyleClassModule } from "primeng/styleclass";
import { TableModule } from "primeng/table";
import { TagModule } from "primeng/tag";
import { TextareaModule } from "primeng/textarea";
import { ToastModule } from "primeng/toast";
import { v4 as uuidv4 } from 'uuid';
import { CurrentUser, SubjectList, UserDetail, UserDetailResponse } from "../../../reusable/models/globalInterface";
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
    TextareaModule,
    AvatarModule,
    DatePickerModule,
    ProgressSpinnerModule,
    ImageModule
  ],
  providers: [ApiService, MessageService, ConfirmationService, ValidationService],
  templateUrl: 'user.html',
  styles: `
 .Profile {
    border-radius: 50% !important;
}
::ng-deep p-datepicker .p-datepicker.p-component.p-inputwrapper.p-inputwrapper-filled {
    width: 100% !important;
}

::ng-deep p-datepicker .p-datepicker .p-datepicker-input {
    width: 100% !important;
}
    `
})

export class userComponent implements OnInit {
  PageState: number = 1;
  imageData: any;
  progressSpinner: boolean = false;
  editMode: boolean = false;
  GenderList: any[] = [];
  DepartmentList: any[] = [];
  RoleList: any[] = [];
  currentDate: any = new Date();
  model: UserDetail = {
    UserGUID: "",
    UserName: "",
    DOB: new Date(),
    DepartmentGUID: "",
    RoleGUID: "",
    GenderGUID: "",
    ProfileGUID: "",
    ProfileURL: "",
    PhoneNo: "",
    EmailID: "",
    LoginID: "",
    PasswordHash: "",
  }

  pageGridList: SubjectList[] = [];

  GetApiUrl: string = 'GetUserSearchPage';
  constructor(
    public apiService: ApiService,
    private messageService: MessageService,
    public confirmationService: ConfirmationService,
    public validation: ValidationService,
  ) { }
  ngOnInit(): void {
    this.loadData();
    this.newform();
  }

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
    this.loadData();
  }

  loadData() {
    this.apiService.GetDropdown('Gender').subscribe((result: any) => {
      if (result.response._code == '111') {
        this.GenderList = result.DropdownList;
      }
    })
    this.apiService.GetDropdown('Department').subscribe((result: any) => {
      if (result.response._code == '111') {
        this.DepartmentList = result.DropdownList;
      }
    })
    this.apiService.GetDropdown('Role').subscribe((result: any) => {
      if (result.response._code == '111') {
        this.RoleList = result.DropdownList;
      }
    })
  }

  newform() {
    this.model = {
      UserGUID: uuidv4(),
      UserName: "",
      DOB: new Date(),
      DepartmentGUID: null,
      RoleGUID: null,
      GenderGUID: null,
      ProfileGUID: null,
      ProfileURL: "",
      PhoneNo: "",
      EmailID: "",
      LoginID: "",
      PasswordHash: "",
    }

  }

  PageEdit(event: any) {
    let req = {
      UserGUID: event['UserGUID']
    }
    this.apiService.CommonGetService(this.apiService.AdminApi, "GetUserDetail", req).subscribe((result: UserDetailResponse) => {
      if (result.response._code == "111") {
        this.model = Object.assign({}, result.UserDetail[0])
        this.model.DOB = new Date(this.model.DOB)
        console.log("this.model.DOB", this.model.DOB)
        console.log("this.model", this.model)
      }
      else {
        this.messageService.add({ severity: 'danger', summary: 'Error', detail: result.response._Description, life: 1000 })
      }
    })
  }

  onSubmit(form: NgForm) {
    if (this.model.ProfileGUID == "" || this.model.ProfileGUID == null) {
      this.messageService.add({
        severity: 'info',
        summary: "error", detail: "please all mandatory fields", life: 1000
      });
      console.log("exam")
      return;
    }
    this.progressSpinner = true;
    this.model.DOB = this.apiService.formatDate(this.model.DOB);
    console.log("model", this.model)
    this.apiService.CrmPostJsonService(this.apiService.AdminApi, "PostUserDetail", this.model).subscribe((result: UserDetailResponse) => {
      if (result.response._code == "111") {
        form.resetForm();
        this.progressSpinner = false;
        this.PageState = 0;
        this.messageService.add({ severity: 'success', summary: result.response._Source, detail: result.response._Description, life: 1000 });
      }
      else {
        this.model.DOB = new Date(this.model.DOB)
        this.progressSpinner = false;
        this.messageService.add({
          severity: 'info',
          summary: result.response._status, detail: result.response._Source, life: 1000
        });
      }
    })
  }



  Clear(form: NgForm) {
    form.resetForm()

  }



  onFileSelected(event: Event) {
    let CurrentUser: CurrentUser = JSON.parse(sessionStorage.getItem('CurrentUser') || '')
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      let FileUploadData = this.imageData;
      const formData: FormData = new FormData();
      formData.append("File", input.files[0]);
      formData.append("PrimaryGUID", this.model.UserGUID);
      formData.append("UpdatedBy", CurrentUser.UserGUID);
      this.apiService.CrmPostJsonService(this.apiService.fileUpload, "UploadFile", formData).subscribe((result: any) => {
        /* {
            "ImageName": "1217703.png",
            "FileGUID": "f0bfef9f-729d-4903-8646-f14031a40033",
            "PrimaryGUID": "da22cce0-4cb3-4cf6-a862-6d0af25dee49",
            "PathUrl": "/Uploads/1217703.png",
            "UploadedAt": "24-02-2025 11:58:05 PM",
            "UploadedBy": null
        } */
        if (result.response._code == '111') {
          this.model.ProfileGUID = result.fileDetail[0].FileGUID
          this.model.ProfileURL = result.fileDetail[0].PathUrl
        }
      })
    }
  }
}
