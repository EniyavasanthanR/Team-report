
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';

import { AuthService } from './auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  // Only access the token in the browser
  if (!isPlatformBrowser(platformId)) {
    return next(req);
  }

  const token = authService.getToken();

  // Add token only to Laravel API requests
  if (token && req.url.startsWith('http://127.0.0.1:8000/api/')) {
    const modifiedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(modifiedRequest);
  }

  return next(req);
};
