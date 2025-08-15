import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private _username: string | null = null;

  login(username: string) {
    this._username = username;
    // Optionally save in localStorage:
    localStorage.setItem('username', username);
  }

  logout() {
    this._username = null;
    localStorage.removeItem('username');
  }

  get username() {
    if (!this._username) {
      this._username = localStorage.getItem('username');
    }
    return this._username;
  }

  get isLoggedIn() {
    return !!this.username;
  }
}
