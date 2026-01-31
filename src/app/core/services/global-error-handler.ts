import { ErrorHandler, Injectable } from '@angular/core';
import { ErrorLoggingService } from './error-logging.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private errorLogging: ErrorLoggingService) {}

  handleError(error: any): void {
    this.errorLogging.logError(error, 'Global Frontend Error');
    // You can also send to a remote logging service here
    console.error('Global Error Handler:', error);
  }
}