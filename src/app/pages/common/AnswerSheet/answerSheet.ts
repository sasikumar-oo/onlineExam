


import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FieldsetModule } from 'primeng/fieldset';
import { ProgressBarModule } from 'primeng/progressbar';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SpeedDialModule } from 'primeng/speeddial';
import { StepperModule } from 'primeng/stepper';
import { StepsModule } from 'primeng/steps';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { v4 as uuidv4 } from 'uuid';
import { CurrentUser } from '../../../reusable/models/globalInterface';
import { ApiService } from '../../service/api.service';
interface Option {
  QuestionGUID: string
  OptionName: string
  OptionGUID: string
}

interface Question {
  QuestionGUID: string
  ExamGUID: string
  QuestionName: string
  QuestionMark: string
  AnswerTypeGUID: string
  AnswerTypeName: string
  Options: Option[]
}

interface Exam {
  ExamGUID: string
  ExamName: string
  DepartmentGUID: string
  DepartmentName: string | null
  SubjectGUID: string
  SubjectName: string | null
  CreatedBy: string
  CreatedByName: string | null
  ExamDate: string
  ExamDuration: string
  ExamMark: string
  QuestionCount: string | null
  QuestionList: Question[]
}

interface Answer {
  QuestionGUID: string
  AnswerTypeGUID: string
  AnswerText: string
  SelectedAnswerGUID: string
}

interface AnswerSheet {
  AnswerSheetGUID: string
  ExamGUID: string
  UserGUID: string
  DepartmentGUID: string
  AnswersList: Answer[]
}

@Component({
  selector: 'app-answerSheet',
  templateUrl: 'answerSheet.html',
  styleUrl: 'answersheet.scss',
  providers: [ApiService, MessageService, ConfirmationService],
  imports: [ButtonModule,
    RadioButtonModule,
    ReactiveFormsModule,
    FieldsetModule,
    CommonModule,
    CardModule,
    TagModule,
    FormsModule,
    SpeedDialModule,
    ProgressBarModule,
    StepperModule,
    StepsModule,
    ConfirmDialogModule,
    ToastModule,
    TextareaModule
  ],
  standalone: true,
})

export class answerSheet implements OnInit, OnDestroy {
  @ViewChild("examForm") examForm!: NgForm
  private visibilityChangeHandler!: () => void;

  speedailItem = [
    { icon: 'pi pi-home', command: () => this.currentQuestionIndex = 0 },
    { icon: 'pi pi-list', command: () => { } }
  ];

  exam: any
  remainingTime = ""
  examEndTime!: Date;
  currentQuestionIndex = 0
  progress = 0
  myInterval: any;
  answerSheet: any = {
    AnswerSheetGUID: "",
    ExamGUID: "",
    UserGUID: "",
    DepartmentGUID: "",
    AnswersList: [],
  }

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    public route: ActivatedRoute,
    public apiService: ApiService,
    public router: Router,
  ) {
    // This would typically come from a service
    this.exam = JSON.parse(sessionStorage.getItem('Exam') || "")
    this.newform()

    // Initialize answer sheet with exam data
    route.queryParams.subscribe(res => {
      apiService.CommonGetService(apiService.ExamApi, "GetExamDetail", res).subscribe(result => {
        if (result.response._code == "111") {
          this.exam = Object.assign({}, result.ExamList[0])
          this.answerSheet.ExamGUID = this.exam.ExamGUID
          this.answerSheet.DepartmentGUID = this.exam.DepartmentGUID

          // Initialize answers list with empty answers for each question
          this.exam.QuestionList.forEach((question: any) => {
            this.answerSheet.AnswersList.push({
              QuestionGUID: question.QuestionGUID,
              AnswerTypeGUID: question.AnswerTypeGUID,
              AnswerText: "",
              SelectedAnswerGUID: "",
            })
          })
          // Calculate exam end time
          const [hours, minutes] = this.exam.ExamDuration.split(":").map(Number)
          this.examEndTime = new Date()
          this.examEndTime.setHours(this.examEndTime.getHours() + hours)
          this.examEndTime.setMinutes(this.examEndTime.getMinutes() + minutes)
          // Start timer
          this.enterFullscreen()
          this.detectTabSwitch()
          this.updateRemainingTime()
          this.myInterval = setInterval(() => this.updateRemainingTime(), 1000)
        }
      })
    })


  }

  ngOnInit(): void {


    // For demo purposes, set a user GUID
    // In a real application, this would come from authentication4
    let CurrentUser: CurrentUser = JSON.parse(sessionStorage.getItem("CurrentUser") || "");
    this.answerSheet.UserGUID = CurrentUser.UserGUID;
    this.updateProgress()
  }

  newform() {
    this.exam = {
      ExamGUID: "",
      ExamName: "",
      DepartmentGUID: "",
      DepartmentName: "",
      SubjectGUID: "",
      SubjectName: "",
      CreatedBy: "",
      CreatedByName: "",
      ExamDate: "",
      ExamDuration: "",
      ExamMark: "",
      QuestionCount: "",
      QuestionList: []
    }

  }
  detectTabSwitch(): void {
    this.visibilityChangeHandler = () => {
      if (document.hidden) {
        this.endExamDueToTabSwitch();
      }
    };
    document.addEventListener("visibilitychange", this.visibilityChangeHandler)
  }
  handleFullscreenExit = (): void => {
    if (!document.fullscreenElement) {
      this.showFullscreenWarning();
    }
  };

  showFullscreenWarning(): void {

    console.log('test full screen')
    this.confirmationService.confirm({
      message: "You must stay in fullscreen mode during the exam",
      header: "Make FullScreen",
      icon: "pi pi-exclamation-triangle",
      acceptButtonProps: {
        icon: 'pi pi-window-maximize',
        label: 'Make FullScreen'
      },
      accept: () => {
        this.enterFullscreen();
      },
      reject: () => {
        this.enterFullscreen()
      },
      closable: false,
      rejectVisible: false
    })
    // setTimeout(() => this.enterFullscreen(), 1000); // Re-enter fullscreen
  }




  endExamDueToTabSwitch(): void {
    this.messageService.add({
      severity: "error",
      summary: "Exam Ended",
      detail: "You switched tabs or minimized the window. The exam has been submitted.",
    });

    this.submitExam();
  }


  // ... (keep the existing methods)

  updateRemainingTime(): void {
    const now = new Date()
    const diff = this.examEndTime.getTime() - now.getTime()

    if (diff <= 0) {
      this.remainingTime = "00:00:00"
      this.submitExam()
      return
    }

    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    this.remainingTime = `${this.padZero(hours)}:${this.padZero(minutes)}:${this.padZero(seconds)}`
  }
  enterFullscreen() {
    const elem = document.documentElement; // or a specific element
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.requestFullscreen) { // Firefox
      elem.requestFullscreen();
    } else if (elem.requestFullscreen) { // Chrome, Safari
      elem.requestFullscreen();
    } else if (elem.requestFullscreen) { // IE/Edge
      elem.requestFullscreen();
    }

    document.addEventListener("fullscreenchange", this.handleFullscreenExit);
  }

  padZero(num: number): string {
    return num < 10 ? `0${num}` : `${num}`
  }

  // Find the answer in the answers list by question GUID
  getAnswerByQuestionGUID(questionGUID: string): Answer | undefined {
    return this.answerSheet.AnswersList.find((answer:any) => answer.QuestionGUID === questionGUID)
  }

  // Update text answer
  updateTextAnswer(questionGUID: string, text: string): void {
    const answer = this.getAnswerByQuestionGUID(questionGUID)
    if (answer) {
      answer.AnswerText = text
    }
  }

  // Update selected option for multiple choice
  updateSelectedOption(questionGUID: string, optionGUID: string): void {
    const answer = this.getAnswerByQuestionGUID(questionGUID)
    if (answer) {
      answer.SelectedAnswerGUID = optionGUID
    }
  }

  // Check if the form is valid
  isFormValid(): boolean {
    for (const answer of this.answerSheet.AnswersList) {
      const question = this.exam.QuestionList.find((q: any) => q.QuestionGUID === answer.QuestionGUID)
      if (!question) continue

      if (question.AnswerTypeName === "Text" && !answer.AnswerText) {
        return false
      }

      if (question.AnswerTypeName === "Choose" && !answer.SelectedAnswerGUID) {
        return false
      }
    }
    return true
  }

  nextQuestion(): void {
    if (this.currentQuestionIndex < this.exam.QuestionList.length - 1) {
      this.currentQuestionIndex++
      this.updateProgress()
    }
  }

  previousQuestion(): void {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--
      this.updateProgress()
    }
  }

  updateProgress(): void {
    const answeredQuestions = this.answerSheet.AnswersList.filter(
      (answer:any) => answer.AnswerText || answer.SelectedAnswerGUID,
    ).length
    this.progress = (answeredQuestions / this.exam.QuestionList.length) * 100
  }

  confirmSubmit(): void {
    this.confirmationService.confirm({
      message: "Are you sure you want to submit your exam?",
      header: "Confirm Submission",
      icon: "pi pi-exclamation-triangle",
      reject: () => {

      },
      accept: () => {
        this.submitExam()
      },
      acceptButtonProps: {
        icon: 'pi pi-check',
        label: 'Submit'
      },
      rejectButtonProps: {
        icon: 'pi pi-xmark',
        label: 'cancel'
      },
      closable: true,
      rejectVisible: true
    })
  }
  exitFullscreen() {
    if (document.fullscreenElement) {
      // Exit fullscreen mode
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).mozCancelFullScreen) { // Firefox
        (document as any).mozCancelFullScreen();
      } else if ((document as any).webkitExitFullscreen) { // Chrome, Safari
        (document as any).webkitExitFullscreen();
      } else if ((document as any).msExitFullscreen) { // IE/Edge
        (document as any).msExitFullscreen();
      }
    }
  }

  submitExam(): void {
    let data = Object.assign({}, this.answerSheet);
    data.AnswerSheetGUID = uuidv4();
    data.AnswersList = data.AnswersList.filter((ele:any) => ele.AnswerText != "" || ele.SelectedAnswerGUID != "")
    console.log("Submitting answers:", data)
    this.apiService.CrmPostJsonService(this.apiService.ExamApi, "PostAnswerSheet", data).subscribe((result: any) => {
      if (result.response._code == "111") {
        this.messageService.add({
          severity: "success",
          summary: "Exam Submitted",
          detail: result.response._Description,
        })
        this.router.navigate(['/Common/ExamList'])
        clearInterval(this.myInterval);
        this.exitFullscreen();
      } else {
        this.messageService.add({
          severity: "error",
          summary: "Failed",
          detail: result.response._Source,
        })
      }
    })

    // Here you would typically send the answers to your backend
    // this.examService.submitAnswers(this.answerSheet).subscribe(...);

  }
  ngOnDestroy(): void {
    document.removeEventListener("visibilitychange", this.visibilityChangeHandler)
    document.removeEventListener("fullscreenchange", this.handleFullscreenExit)
  }
}

