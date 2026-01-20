import { Component, Input, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bubble',
  standalone: true,  // Add this if it's a standalone component
  imports: [CommonModule], // Ensure this line is included
  templateUrl: './bubble.component.html',
  styleUrls: ['./bubble.component.scss']
})
export class BubbleComponent implements OnInit {
  @Input() color: string = 'blue';
  @Input() size: number = 50;
  @Input() id: number = 0;
  @Input() top: number = 0;
  @Input() left: number = 0;
  isHovered: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  @HostListener('mouseenter') onHover() {
    this.isHovered = true;
  }

  @HostListener('mouseleave') onLeave() {
    this.isHovered = false;
  }

  onClick() {
    //alert('Bubble clicked!');
  }
}
