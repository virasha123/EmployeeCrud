import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  if (localStorage.getItem('admin')) return true;

  alert('Please login first');
  router.navigate(['/login']);
  return false;
};
