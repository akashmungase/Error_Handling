import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ErrorLoggingService {
  private errors: any[] = [];

  constructor(private http: HttpClient) {
    // Load from localStorage if available
    const stored = localStorage.getItem('appErrors');
    if (stored) {
      this.errors = JSON.parse(stored);
    }
  }

  logError(error: any, context: string) {
    const errorEntry = {
      timestamp: new Date().toISOString(),
      context,
      error: error.message || error,
      stack: error.stack || '',
    };
    this.errors.push(errorEntry);
    // Store in localStorage
    localStorage.setItem('appErrors', JSON.stringify(this.errors));
    console.error('Logged Error:', errorEntry);
    // Send to backend
    this.http.post('/api/errors', errorEntry).subscribe({
      next: () => console.log('Error sent to backend'),
      error: (err) => console.error('Failed to send error to backend:', err)
    });
  }

  getErrors() {
    return this.errors;
  }

  clearErrors() {
    this.errors = [];
    localStorage.removeItem('appErrors');
  }
}