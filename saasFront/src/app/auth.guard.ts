import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const  router = inject(Router);

  if(localStorage.getItem('token') == null){
    router.navigate(['/login']);
    return false;
  }else{
    return true;
  }
};
