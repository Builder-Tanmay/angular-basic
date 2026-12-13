import { CanActivateFn, Router } from '@angular/router';
import { LoginServiceService } from '../services/login-service.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  let loginService = inject(LoginServiceService);
  let router = inject(Router);
  if (loginService.isAuthenticated()) {
    return true;
  } else {
    router.navigate(['/']);
    return false;
  }
};
