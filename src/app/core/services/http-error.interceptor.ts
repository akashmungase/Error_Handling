import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ErrorLoggingService } from './error-logging.service';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(private errorLogging: ErrorLoggingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        this.errorLogging.logError(error, `HTTP Error: ${req.method} ${req.url}`);
        return throwError(() => error);
      })
    );
  }
}