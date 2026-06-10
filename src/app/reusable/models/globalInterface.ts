export interface Department {
  DepartmentGUID: string,
  DepartmentName: string,
  SemesterNumber: string,
  DepartmentDescription: string,
  SubjectList: SubjectList[]
}

export interface SubjectList {
  SubjectGUID: string,
  SubjectName: string,
  DepartmentGUID: string,
  SubjectDescription: string,
}

export interface UserDetail {
  UserGUID: string,
  UserName: string,
  DOB: Date | string,
  DepartmentGUID: string | null,
  RoleGUID: string | null,
  GenderGUID: string | null,
  ProfileGUID: string | null,
  ProfileURL: string,
  PhoneNo: string,
  EmailID: string,
  LoginID: string,
  PasswordHash: string
}
export interface Response {
  _status: string;
  _code: string;
  _Source: string;
  _Description: string;
  _Details: string;
  _TransID: null;
  _Timestamp: string;
}
export interface DepartmentResponse {
  response: Response;
  DepartmentList: Department[];
}

export interface UserDetailResponse {
  response: Response,
  UserDetail: UserDetail[]
}


export interface LoginModel {
  LoginID: string,
  LoginPassword: string
}
export interface CurrentUser {
  UserGUID: string;
  UserName: string;
  DOB: Date;
  DepartmentGUID: string;
  DepartmentName: string;
  RoleGUID: string;
  RoleName: 'Staff' | 'Student';
  GenderName: string;
  GenderGUID: string;
  ProfileGUID: string;
  ProfileURL: string;
  PhoneNo: string;
  EmailID: string;
  LoginID: string;
  PasswordHash: string;
}
export interface Options {
  OptionGUID: string;
  QuestionGUID: string;
  OptionName: string;
}

export interface Question {
  ExamGUID: string;
  QuestionGUID: string;
  QuestionName: string;
  QuestionMark: string;
  AnswerTypeGUID: string;
  Options: Options[]
}

export interface ExamType {
  ExamGUID: string;
  ExamName: string;
  DepartmentGUID: string | null;
  SubjectGUID: string | null;
  createdBy: string;
  ExamDate: Date;
  ExamMark: string;
  ExamDuration: string;
  ExamMessage: string;
  QuestionList: Question[]
}

export interface ExamResponse {
  ExamList: ExamType[];
  response: Response;
}
