import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { MessageService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { CheckboxModule } from "primeng/checkbox";
import { DialogService, DynamicDialogConfig, DynamicDialogModule, DynamicDialogRef } from "primeng/dynamicdialog";
import { InputTextModule } from "primeng/inputtext";
import { MessageModule } from "primeng/message";
import { PasswordModule } from "primeng/password";
import { RippleModule } from "primeng/ripple";
import { ToastModule } from "primeng/toast";
import { LoginModel } from "../../reusable/models/globalInterface";
import { ApiService } from "../service/api.service";

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [ButtonModule, DynamicDialogModule, MessageModule, CommonModule, CheckboxModule, ToastModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule],
    providers: [ApiService, MessageService, DialogService],
    styleUrls: ['login.scss'],
    template: `

   <form #PasswordForm="ngForm" (ngSubmit)="passwordSubmit()">
        <div class="col">
            <div class="col-12 text-center">
                <span>Login ID : {{model.LoginID}}</span>
            </div>
        <div class="flex flex-col gap-2">
        <label for="Password">Password</label>
                        <input pInputText id="Password" placeholder="Password" aria-describedby="Password-help"
                            autocomplete="off" name="Password" [(ngModel)]="model.LoginPassword" #password="ngModel"
                            class="w-full" required />
                        <small *ngIf="PasswordForm.submitted && password.invalid" class="text-red-400">
                            <span *ngIf="password.errors?.['required']">
                                Please Enter your Password

                            </span>
                        </small>
                    </div>
                    <div class="flex flex-col gap-2 mt-2">
                        <label for="confirm">confirm Password</label>
                        <input pInputText id="confirm" placeholder="confirm " aria-describedby="Password-help"
                            autocomplete="off" name="confirm" [(ngModel)]="confirmPassword" #confirm="ngModel"
                            class="w-full" required />
                        <small *ngIf="PasswordForm.submitted && confirm.invalid" class="text-red-400">
                            <span *ngIf="password.errors?.['required']">
                                Please Enter your Password

                            </span>
                        </small>
                    </div>
                    <div class="col-12">
                    <p-message icon="pi pi-info-circle" variant="outlined" severity="error"
                     *ngIf="PasswordForm.submitted && model.LoginPassword != confirmPassword"
                     >confirm Password and Password are Mismatch</p-message>
                    </div>
                    <div class="flex flex-col gap-2 mt-3">
                    <button pButton pRipple severity="success" type="submit">
                        <span pButtonLabel>Submit</span>
                    </button>
                </div>
        </div>
   </form>
    `
})
export class PasswordComponent {
    model: LoginModel = {
        LoginID: '',
        LoginPassword: ''
    }
    confirmPassword: any;
    instance: any;

    constructor(public apiService: ApiService, private dialogService: DialogService, public messageService: MessageService, private ref: DynamicDialogRef, public config: DynamicDialogConfig) {
        let data = config.data
        console.log("data", data)
        this.model.LoginID = data.LoginID
    }

    passwordSubmit() {
        console.log("this.model.LoginPassword != this.confirmPassword", this.model.LoginPassword != this.confirmPassword)
        if (this.model.LoginPassword != this.confirmPassword) {
            return;
        }
        this.apiService.CrmPostJsonService(this.apiService.AdminApi, "UpdatePassword", this.model).subscribe((result: any) => {
            if (result != null) {
                if (result.response._code == '111') {
                    this.ref.close(true);
                } else {
                    this.ref.close(false);
                }
            }
        })

    }

}
