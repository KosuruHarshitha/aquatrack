import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  signUpWithEmail(email: string, password: string) {
    console.log('Sign up with email:', email, password);
    // Later: Firebase email/password signup
  }

  loginWithGoogle() {
    console.log('Google login');
    // Later: Firebase Google login
  }

  logout() {
    console.log('Logout');
  }

  isLoggedIn(): boolean {
    return false;
    // Later: return actual auth state
  }
}
