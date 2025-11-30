import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  loginDTO,
  loginResponseDTO,
  registerDTO,
  registerResponseDTO,
} from './../dtos/authDto';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http: HttpClient = inject(HttpClient);
  apiUrl = environment.apiUrl;
  register(credentials: registerDTO) {
    return this.http.post<registerResponseDTO>(
      `${this.apiUrl}/auth/register`,
      credentials
    );
  }
  login(credentials: loginDTO) {
    return this.http.post<loginResponseDTO>(
      `${this.apiUrl}/auth/login`,
      credentials
    );
  }
}
