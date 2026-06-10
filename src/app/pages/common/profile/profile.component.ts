import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-profile',
  imports: [],
  providers: [ApiService],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  profileDetails: any;

  constructor(public apiService: ApiService) {
  }

  ngOnInit() {
    this.getProfileDetails();
  }

  getProfileDetails() {
    this.profileDetails = JSON.parse(sessionStorage.getItem("CurrentUser") || "")

  }


}
