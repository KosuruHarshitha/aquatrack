import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, MatIcon],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService) {}

  signUpWithEmail() {
    this.authService.signUpWithEmail(this.email, this.password);
  }

  continueWithGoogle() {
    this.authService.loginWithGoogle();
  }
}
