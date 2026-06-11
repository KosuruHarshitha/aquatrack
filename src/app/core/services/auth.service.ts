import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUserNameSignal = signal('Farmer');
  private readonly loggedInSignal = signal(false);

  readonly currentUserName = this.currentUserNameSignal.asReadonly();

  constructor() {
    const savedName =
      typeof localStorage !== 'undefined'
        ? localStorage.getItem('aqua-user-name')
        : null;

    if (savedName) {
      this.currentUserNameSignal.set(savedName);
      this.loggedInSignal.set(true);
    }
  }

  signUpWithEmail(email: string, password: string) {
    console.log('Sign up with email:', email, password);
    this.setCurrentUserName(email);
    this.loggedInSignal.set(true);
    // Later: Firebase email/password signup
  }

  loginWithGoogle() {
    console.log('Google login');
    this.loggedInSignal.set(true);
    // Later: Firebase Google login
  }

  logout() {
    console.log('Logout');
    this.currentUserNameSignal.set('Farmer');
    this.loggedInSignal.set(false);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('aqua-user-name');
    }
  }

  isLoggedIn(): boolean {
    return this.loggedInSignal();
    // Later: return actual auth state
  }

  private setCurrentUserName(value: string) {
    const formattedName = this.formatDisplayName(value);

    this.currentUserNameSignal.set(formattedName);

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('aqua-user-name', formattedName);
    }
  }

  private formatDisplayName(value: string) {
    const localPart = value.includes('@') ? value.split('@')[0] : value;
    const cleaned = localPart.replace(/[._-]+/g, ' ').trim();

    if (!cleaned) {
      return 'Farmer';
    }

    return cleaned
      .split(' ')
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
}
