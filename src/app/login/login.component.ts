import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 user = {
    username: '',
    password: ''
  };

  message = '';

  constructor(private http: HttpClient) {}

  submit() {
    this.http.post(
      'http://localhost:8080/api/register',
      this.user,
      { responseType: 'text' }
    ).subscribe({
      next: res => {
        this.message = res;
        this.user = { username: '', password: '' };
      },
      error: () => this.message = 'Server error'
    });
  }
}

