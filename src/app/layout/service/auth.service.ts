import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor() { }

    isAuthenticatedUser(): boolean {
        return sessionStorage.getItem('CurrentUser') ? true : false;
    }
}
