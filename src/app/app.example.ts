export const ExampleComponent = `import { Component } from '@angular/core';
import { AngularVlibras } from 'angular-vlibras';

@Component({
  selector: 'app-root',
  imports: [AngularVlibras],
  template: \`
    <angular-vlibras
      position="bottom-right"
      avatar="guga"
      [opacity]="0.8"
    />
  \`,
})
export class App {}`;
