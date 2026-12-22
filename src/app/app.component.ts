import { Component, ChangeDetectionStrategy } from '@angular/core';
import type { NucleusPackageManager } from 'nucleus-angular';
import { NucleusAngularApp } from 'nucleus-angular';

import pkg from '../../package.json';
import pkgNPM from '../../projects/angular-vlibras/package.json';
import { ExampleVlibras } from './example/example.component';
import { AngularVlibras } from '../../projects/angular-vlibras/src/public-api';
import { ExampleComponent } from './app.example';
@Component({
    selector: 'app-root',
    imports: [NucleusAngularApp, ExampleVlibras, AngularVlibras],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent {
  public appVersion;
  public angularVersion;
  public configNucleus: {
    name: string;
    packageManagers: NucleusPackageManager[];
    github: string;
    npm: string;
    appVersion: string;
    angularVersion: string;
    stepsInstall: Array<{ name: string; language: string; content: string }>;
  };

  constructor() {
    this.appVersion = pkgNPM.version;
    this.angularVersion = pkg.dependencies?.['@angular/core'].replace('^', '');
    this.configNucleus = {
      name: 'angular-vlibras',
      packageManagers: ['pnpm', 'yarn', 'bun'],
      github: 'https://github.com/angular-a11y/angular-vlibras',
      npm: 'https://www.npmjs.com/package/angular-vlibras',
      appVersion: this.appVersion,
      angularVersion: this.angularVersion,
      stepsInstall: [
        {
          name: 'Install',
          language: 'bash',
          content: 'npm install angular-vlibras',
        },
        {
          name: 'Usage',
          language: 'typescript',
          content: ExampleComponent,
        },
      ],
    };
  }
}
