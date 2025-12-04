import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {

      let message = 'Something went wrong!';

      if (err.status === 0) {
        message = 'No Internet Connection';
      } else if (err.status === 404) {
        message = 'API Not Found (404)';
      } else if (err.status === 500) {
        message = 'Internal Server Error (500)';
      } else if (err.error?.message) {
        message = err.error.message;
      }

      snackBar.open(message, 'Close', {
        duration: 4000,
        verticalPosition: 'top'
      });

      return throwError(() => err);
    })
  );
};
