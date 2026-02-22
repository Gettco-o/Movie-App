import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { map, take } from 'rxjs';
import { AuthService } from '../services/auth-service';

export const loginGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // Assuming state.isLoggedIn$ is an Observable<boolean>
  return auth.isAuthenticated$.pipe(
    take(1), // Take the current value and complete
    map(isLoggedIn => {
      if (isLoggedIn) {
        // User is already here! Send them away from the login page
        return router.parseUrl('/movies'); 
      }
      return true; // Allow access to login page
    })
  );
};