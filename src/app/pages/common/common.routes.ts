import { Routes } from '@angular/router';
import { AnswersheetEnterMarkComponent } from './answersheet-enter-mark/answersheet-enter-mark.component';
import { AnswerTypeComponent } from './AnswerType/answerType';
import { departmentComponent } from './department/department';
import { ExamComponent } from './exam/exam';
import { examListComponent } from './examStudent/examlist';
import { ProfileComponent } from './profile/profile.component';
import { StudentResultViewComponent } from './student-result-view/student-result-view.component';
import { userComponent } from './user/user';

export default [
  { path: 'Department', component: departmentComponent },
  { path: 'AnswerType', component: AnswerTypeComponent },
  { path: 'User', component: userComponent },
  { path: 'ExamType', component: ExamComponent },
  { path: "ExamList", component: examListComponent },
  { path: "Profile", component: ProfileComponent },
  { path: "StaffAnswerSheet", component: AnswersheetEnterMarkComponent },
  { path: "Result", component: StudentResultViewComponent },
] as Routes;
