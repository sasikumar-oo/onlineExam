import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';
import { LoginModel } from '../../reusable/models/globalInterface';
import { ApiService } from '../service/api.service';
import { PasswordComponent } from './password';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ButtonModule,
    ToastModule,
    PasswordModule, DynamicDialogModule, CommonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule, AppFloatingConfigurator],
  templateUrl: 'login.html',
  providers: [ApiService, MessageService, DialogService],
  styleUrls: ['login.scss']
})
export class Login implements OnInit {
  model: LoginModel = {
    LoginID: '',
    LoginPassword: ''
  }
  ref: DynamicDialogRef | undefined;

  constructor(public apiService: ApiService, public dialogService: DialogService, public messageService: MessageService,
    public router: Router,
  ) {

  }
  ngOnInit(): void {
    this.model = {
      LoginID: '',
      LoginPassword: ''
    }
  }

  show() {
    this.ref = this.dialogService.open(PasswordComponent, {
      header: 'Set New Password',

      width: '30vw',
      modal: true,
      data: this.model,
      focusOnShow: false,
      breakpoints: {
        '960px': '75vw',
        '640px': '90vw'
      },
    });
    this.ref.onClose.subscribe((result: any) => {
      if (result) {
        this.model.LoginPassword = '';
      }
    })
  }

  submit() {
    this.apiService.CrmPostJsonService(this.apiService.AdminApi, "GetSign", this.model).subscribe((result: any) => {
      console.log("rsult", result)
      if (result != null) {
        if (result.response._code == '111') {
          this.router.navigate(['/'])
          sessionStorage.setItem('CurrentUser', JSON.stringify(result.UserDetail[0]));
        }
        else if (result.response._code == '222') {
          this.show()
        }
        else {
          this.messageService.add({
            severity: 'info',
            summary: result.response._status, detail: result.response._Source, life: 1000
          });
        }
      }
    })
  }

  checked: boolean = false;
}
/* <div>
                            <label for="email1" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">Email</label>
                            <input pInputText id="email1" type="text" placeholder="Email address" class="w-full md:w-[30rem] mb-8" [(ngModel)]="email" />

                            <label for="password1" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">Password</label>
                            <p-password id="password1" [(ngModel)]="password" placeholder="Password" [toggleMask]="true" styleClass="mb-4" [fluid]="true" [feedback]="false"></p-password>

                            <div class="flex items-center justify-between mt-2 mb-8 gap-8">
                                <div class="flex items-center">
                                    <p-checkbox [(ngModel)]="checked" id="rememberme1" binary class="mr-2"></p-checkbox>
                                    <label for="rememberme1">Remember me</label>
                                </div>
                                <span class="font-medium no-underline ml-2 text-right cursor-pointer text-primary">Forgot password?</span>
                            </div>
                            <p-button label="Sign In" styleClass="w-full" routerLink="/"></p-button>
                        </div> */
