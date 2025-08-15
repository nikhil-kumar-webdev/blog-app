import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';

import { routes } from './app.routes';

export const environment = {
  production: false,
  firebase: {
    apiKey: 'AIzaSyDNPAS3Bvwl1Swq9EPqzcqESKQpl370UIE',
    authDomain: 'fir-2bd2f.firebaseapp.com',
    projectId: 'fir-2bd2f',
    storageBucket: 'fir-2bd2f.firebasestorage.app',
    messagingSenderId: '220846791082',
    appId: '1:220846791082:web:120c4ad37dcbe4905373d3',
    measurementId: 'G-K65R37NWMJ',
  },
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
  ],
};
