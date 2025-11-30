import { MatIconModule } from '@angular/material/icon';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { loginDTO } from '../../dtos/authDto';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButton,
    MatSelectModule,
    MatIconModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  @Output() switchMode = new EventEmitter<boolean>();
  trocarParaRegister() {
    this.switchMode.emit(false);
  }
  form;
  hide = signal(true);
  switchPasswordVisibility(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  private snack = inject(MatSnackBar);
  private readonly authService: AuthService = inject(AuthService);
  private router = inject(Router);
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  submit() {
    if (this.form.invalid) return;
    const credentials: loginDTO = {
      email: this.form.value.email!,
      password: this.form.value.password!,
    };
    const response = this.authService.login(credentials);
    response.subscribe({
      next: (res) => {
        console.log('User logged in successfully:', res);
        this.showSuccess();
        this.router.navigate(['/home']);
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.showError();
      },
    });
  }
  showSuccess() {
    this.snack.open('Login realizado com sucesso', 'Fechar', {
      duration: 3000,
      panelClass: ['snackbar-success'],
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }
  showError() {
    this.snack.open('Credenciais inválidas', 'Fechar', {
      duration: 3000,
      panelClass: ['snackbar-error'],
      horizontalPosition: 'end',
      verticalPosition: 'top',
    });
  }
}
