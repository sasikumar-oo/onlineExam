import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { MessageService } from "primeng/api";
import { ButtonModule } from 'primeng/button';
import { CardModule } from "primeng/card";
import { TagModule } from "primeng/tag";
import { SearchPage } from "../../../reusable/SearchPage/searchPage";
import { ApiService } from "../../service/api.service";

@Component({
	selector: 'app-department',
	standalone: true,
	imports: [CardModule, ButtonModule, SearchPage, CommonModule, TagModule],
	providers: [ApiService, MessageService],
	templateUrl: 'answerType.html',
	styles: ``
})

export class AnswerTypeComponent {
	PageState: number = 1;


	GetApiUrl = "GetAnswerType"

	constructor(public apiService: ApiService, private messageService: MessageService) { }


	PageMode(event: number) {
		this.PageState = event;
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

	PageEdit(event: any) {
		let req = {
			AnswerTypeGUID: event['AnswerTypeGUID']
		}
		this.apiService.CommonGetService(this.apiService.AdminApi, this.GetApiUrl, req).subscribe((result: any) => {
			if (result.response._code == "111") {
				console.log("editRecord", result)
			}
			else {
				this.messageService.add({ severity: 'danger', summary: 'Error', detail: result.response._Description, life: 3000 })
			}
		})
	}
}
