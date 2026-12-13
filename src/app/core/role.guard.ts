import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { Role } from './models';

/** Pusti naprej samo uporabnike z eno od naštetih vlog, ostale preusmeri na prijavo. */
export function roleGuard(roles: Role[]): CanActivateFn {
  return (_route, state) => {
    const auth = inject(AuthService);
    if (auth.hasRole(roles)) {
      return true;
    }
    return inject(Router).createUrlTree(['/prijava'], { queryParams: { nazaj: state.url } });
  };
}
