import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NucleusBox, NucleusCode } from 'nucleus-angular';

@Component({
    selector: 'example-vlibras',
    imports: [NucleusBox, NucleusCode],
    templateUrl: './example.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './example.component.scss'
})
export class ExampleVlibras {
  readonly positions = ['left', 'right', 'top', 'bottom', 'top-left', 'top-right', 'bottom-left', 'bottom-right'];
  readonly avatars = ['guga', 'icaro', 'hosana', 'random'];

  readonly usageExample = '<angular-vlibras />';
  readonly positionExample = '<angular-vlibras position="left" />';
  readonly avatarExample = '<angular-vlibras avatar="hosana" />';
  readonly opacityExample = '<angular-vlibras [opacity]="0.8" />';
}
