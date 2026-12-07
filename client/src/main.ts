import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

//start the app using the main app and config
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));