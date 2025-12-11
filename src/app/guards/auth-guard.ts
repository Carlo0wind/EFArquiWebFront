import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    // Verificar roles si están especificados en la ruta
    const requiredRoles = route.data['roles'] as Array<string>;

    if (requiredRoles) {
      const userRoles = authService.getRoles();
      const hasRole = requiredRoles.some(role => userRoles.includes(role));

      if (!hasRole) {
        router.navigate(['/home']);
        return false;
      }
    }
    return true;
  }
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
};
