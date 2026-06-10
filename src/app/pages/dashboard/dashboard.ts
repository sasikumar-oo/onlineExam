import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { ApiService } from '../service/api.service';
import { ChartPieDemo } from './components/peichart';
import { RecentSalesWidget } from './components/recentsaleswidget';
import { RevenueStreamWidget } from './components/revenuestreamwidget';

@Component({
  selector: 'app-dashboard',
  imports: [CardModule, ButtonModule, ChartModule, CardModule, RecentSalesWidget, RevenueStreamWidget, ChartPieDemo, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  providers: [ApiService]
})
export class Dashboard implements OnInit {
  chartData: any;
  currentUser: any;
  birthDayList: any[] = [];
  studentCount: any = 0;
  LatestResult10: any[] = [];
  resultList: any[] = [];
  countdown: string = '';
  targetDate = new Date();
  private timer: any;
  constructor(
    public apiService: ApiService,
    public router: Router,
  ) {

  }

  ngOnInit(): void {
    this.currentUser = JSON.parse(sessionStorage.getItem('CurrentUser') || "")
    this.getDashBoard()
  }

  getDashBoard() {

    let req = {
      "userGuid": this.currentUser.UserGUID
    }
    this.apiService.CommonGetService(this.apiService.ExamApi, "GetDashboardstudent", req).subscribe(result => {
      if (result.response._code == '111') {
        console.log(result.BirthdayList);
        this.birthDayList = result.BirthdayList;
        if (this.birthDayList.length > 0) {
          this.birthDayList.forEach(ele => {
            ele.DOB = this.formatDate(ele.DOB)
          })
        }

        if (result.ExamCounterDown.length > 0) {
          this.targetDate = this.convertDateFormat(result.ExamCounterDown[0]?.ExamDate)
          this.startCountdown();
          let now = new Date();
          if (this.targetDate < now) {
            this.countdown = "no Exam";
            return;
          }
        } else {

        }
        this.studentCount = result.StudentCount[0].StudentCount;
        this.LatestResult10 = result.LatestResult10;
        this.resultList = result.LatestResult;


      }
    })
  }

  formatDate(dateString: any) {
    let [day, month, year, time, period] = dateString.split(/[-\s:]/);

    let hours = parseInt(time);
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    let date = new Date(year, month - 1, day, hours, 0, 0);

    let formattedDate = date.getFullYear() + "/" +
      String(date.getMonth() + 1).padStart(2, '0') + "/" +
      String(date.getDate()).padStart(2, '0');

    return formattedDate;
  }

  convertDateFormat(dateString: string): Date {
    const [day, month, year, time, minutes, seconds, period] = dateString.split(/[-\s:]/);

    let hours = parseInt(time, 10);  // Extract hours correctly
    const mins = parseInt(minutes, 10);
    const secs = parseInt(seconds, 10);

    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;

    return new Date(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10), hours, mins, secs);
  }

  startCountdown() {
    this.timer = setInterval(() => {
      const now = new Date().getTime();
      const timeDiff = this.targetDate.getTime() - now;
      if (timeDiff <= 0) {
        this.countdown = "no Exam";
        clearInterval(this.timer);
        return;
      }

      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

      this.countdown = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
  }



}

