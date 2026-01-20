import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
})
export class HeaderComponent {
  @Input() username: string = '';
  @Input() accuracy: number = 0;
  @Input() timeElapsed: number = 0;
}
