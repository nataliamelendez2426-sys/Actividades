import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard } from './auth-guard';

describe('authGuard (clase)', () => {
  let guard: authGuard;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    // Creamos un mock del Router
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        authGuard,
        { provide: Router, useValue: routerSpy }
      ]
    });

    guard = TestBed.inject(authGuard);
  });

  it('debería ser creado', () => {
    expect(guard).toBeTruthy();
  });
});
