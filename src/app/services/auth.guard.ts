import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from './user.service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(UserService);
  const router = inject(Router)
   const snackBar = inject(MatSnackBar);

  if(authService.isLoggedIn()){
    return true;
  }else{
      snackBar.open('Access Denied! Please Login.', 'Close', {
        duration: 4000,
        verticalPosition: 'top'
      });
       router.navigate(['/login']);
       return false;  
    
  }
  
};
