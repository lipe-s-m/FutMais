import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { registerDTO } from '../../dtos/authDto';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatError,
    MatInputModule,
    MatButton,
    MatIconModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  @Output() switchMode = new EventEmitter<boolean>();
  trocarParaLogin() {
    this.switchMode.emit(true);
  }
  form;
  hide = signal(true);
  switchPasswordVisibility(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  private snack = inject(MatSnackBar);

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.form = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]],
      },
      {
        validators: passwordMatchValidator('password', 'confirmPassword'),
      }
    );
  }

  submit() {
    if (this.form.invalid) return;
    const credentials: registerDTO = {
      username: this.form.value.name!,
      email: this.form.value.email!,
      password: this.form.value.password!,
      passwordConfirmation: this.form.value.confirmPassword!,
    };
    if (credentials === null) return;
    const response = this.authService.register(credentials);
    response.subscribe({
      next: (res) => {
        alert('Registration successful!');
        console.log('User registered successfully:', res);
      },
      error: (error) => {
        console.error('Registration failed:', error);
        this.showError();
      },
    });
  }
  showError() {
    this.snack.open('Credenciais inválidas', 'Fechar', {
      duration: 30000,
      panelClass: ['snackbar-error'],
    });
  }
}
