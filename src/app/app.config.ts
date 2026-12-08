import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding() : les paramètres de l'URL (:id, :title)
    // arrivent directement dans les input() des composants
    provideRouter(routes, withComponentInputBinding()),
  ]
};
