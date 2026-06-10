import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { map, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ApiService {

    apiUrl: String = 'http://localhost:5087/api/';
    BaseUrl: String = "http://localhost:5087"
    AdminApi: string = this.apiUrl + 'Admin/';
    ExamApi: string = this.apiUrl + 'Exam/';
    fileUpload: string = this.apiUrl + "fileUpload/";
    baseHeaders = new HttpHeaders().set('X-Debug-Level', 'minimal');

    constructor(public http: HttpClient, public messageService: MessageService) { }

    isLoggedIn(): boolean {
        const token = localStorage.getItem('authToken'); // Example logic
        return !!token; // Return true if token exists
    }

    CommonGetService(Controller: string, ApiName: string, params: object): Observable<any> {
        let ApiUrl = Controller + ApiName;
        return this.HttpGetJson(ApiUrl + '?' + this.toQueryString(params));
    }

    CrmPostJsonService(Controller: string, ApiName: string, data: any): Observable<any> {
        let ApiUrl = Controller + ApiName;
        return this.HttpPostJSON(ApiUrl, data);
    }


    GetDropdown(filterref: String, refValue: string = "") {
        let url =
            refValue == "" ? `http://localhost:5087/api/Admin/GetDropdown?FilterRef=${filterref}` : `http://localhost:5087/api/Admin/GetDropdown?FilterRef=${filterref}&refValue=${refValue}`;
        return this.http.get(url).pipe(map((response: any) => {
            if (response.response != null) {
                if (response.response._code == "111" || response.response._code == "333" || response.response._code == "334") {
                    return response;
                }
                else if (response.response._code == "555") {
                    //  this.toastr.warning(this.JsonErrorMsg.sessionTimeOutMsg, 'Warning');
                    return null;
                }
                else {
                    // this.toastr.error("00Oops!! unable to process your request, Please contact administrator.", 'Error');
                    return response;
                }
            } else {
                this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Something went wrong...' });
                return null;
            }
        }));
    }



    toQueryString(params: any): string {
        const searchParams = new URLSearchParams();
        for (const key in params) {
            if (params[key] !== undefined) {
                searchParams.append(key, String(params[key]));
            }
        }
        return searchParams.toString();
    }

    HttpGetJson(Url: any): any {
        return this.http.get(Url).pipe(map((response: any) => {
            if (response.response != null) {
                if (response.response._code == "111" || response.response._code == "333" || response.response._code == "334") {
                    return response;
                }
                else if (response.response._code == "555") {
                    //  this.toastr.warning(this.JsonErrorMsg.sessionTimeOutMsg, 'Warning');
                    return null;
                }
                else {
                    // this.toastr.error("00Oops!! unable to process your request, Please contact administrator.", 'Error');
                    return response;
                }
            } else {
                this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Something went wrong...' });
                return null;
            }
        }));

    }

    HttpPostJSON(url: string, data: any) {
        return this.http.post(url, data).pipe(map((response: any) => {
            if (response.response != null) {
                if (response.response._code == "111" || response.response._code == "333" || response.response._code == "332" || response.response._code == "223" || response.response._code == "222" || response.response._code == "112") {
                    return response;
                }
                else if (response.response._code == "555") {
                    //  this.toastr.warning(this.JsonErrorMsg.sessionTimeOutMsg, 'Warning');
                    // this.loggedOut();
                    return null;
                }
                else {
                    return response;
                }
            } else if (response._code == "111" || response._code == "333" || response._code == "332" || response._code == "222" || response.response._code == "223" || response.response._code == "112") {
                // this.toastr.error("Oops!! unable to process your request, Please contact administrator.", 'Error');
                return response;
            }
            else {
                this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Something went wrong...' });
                return null;
            }
        }));
    }

    formatDate(date: any) {
        if (date != null && date != "") {
            let d: any = new Date(date);
            if (d != "Invalid Date") {
                var day = d.getDate();
                var month = d.getMonth() + 1;
                var year = d.getFullYear();
                return (
                    year +
                    "-" +
                    (month < 10 ? "0" : "") +
                    month +
                    "-" +
                    (day < 10 ? "0" : "") +
                    day
                );
            }
        } else {
            return date;
        }
    }

    formatDMY(date: any) {
        if (date != null && date != "") {
            let d: any = new Date(date);
            if (d != "Invalid Date") {
                var day = d.getDate();
                var month = d.getMonth() + 1;
                var year = d.getFullYear();
                return (
                    (day < 10 ? "0" : "") + day + "-" + (month < 10 ? "0" : "") + month + "-" + year
                );
            }
        } else {
            return date;
        }
    }

    formatYMD(date: any) {
        if (date != null && date != "") {
            let d: any = new Date(date);
            if (d != "Invalid Date") {
                var day = d.getDate();
                var month = d.getMonth() + 1;
                var year = d.getFullYear();
                return (
                    // (day < 10 ? "0" : "") + day + "-" + (month < 10 ? "0" : "") + month + "-" + year
                    year + "-" + (month < 10 ? "0" : "") + month + "-" + (day < 10 ? "0" : "") + day

                );
            }
        } else {
            return date;
        }
    }

    formatMDY(date: any) {
        if (date != null && date != "") {
            let d: any = new Date(date);
            if (d != "Invalid Date") {
                var day = d.getDate();
                var month = d.getMonth() + 1;
                var year = d.getFullYear();
                return (
                    // (day < 10 ? "0" : "") + day + "-" + (month < 10 ? "0" : "") + month + "-" + year
                    (month < 10 ? "0" : "") + month + "-" + (day < 10 ? "0" : "") + day + "-" + year
                );
            }
        } else {
            return date;
        }
    }

    formatDateHHMM(date: any) {
        if (date != null && date != "") {
            let d: any = new Date(date);
            if (d != "Invalid Date") {
                var day = d.getDate();
                var month = d.getMonth() + 1;
                var year = d.getFullYear();
                var hour = d.getHours();
                var minutes = d.getMinutes();
                return (
                    year +
                    "-" +
                    (month < 10 ? "0" : "") +
                    month +
                    "-" +
                    (day < 10 ? "0" : "") +
                    day +
                    " " +
                    (hour < 10 ? "0" : "") +
                    hour +
                    ":" +
                    (minutes < 10 ? "0" : "") +
                    minutes
                );
            } else {
                d = [];
                d = date.split("-");
                day = d[0];
                month = d[1];
                year = d[2];
                return (
                    year +
                    "-" +
                    (month < 10 ? "0" : "") +
                    month +
                    "-" +
                    (day < 10 ? "0" : "") +
                    day +
                    " " +
                    (hour < 10 ? "0" : "") +
                    hour +
                    ":" +
                    (minutes < 10 ? "0" : "") +
                    minutes
                );
            }
        } else {
            return date;
        }
    }


}
