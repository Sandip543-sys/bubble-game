import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-question-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './question-modal.component.html',
  styleUrls: ['./question-modal.component.scss'],
})
export class QuestionModalComponent implements OnInit {
  @Input() question: any;
  @Input() timeLimit: number = 30;
  @Output() answerSelected = new EventEmitter<string>(); // Emit selected answer
  @Output() skipQuestion = new EventEmitter<void>(); // Emit skip event
  remainingTime: number = this.timeLimit;
  selectedAnswer: string | null = null;
  timer: any;

  ngOnInit(): void {
    this.startTimer();
  }

 startTimer() {
  this.remainingTime = this.timeLimit;  // Reset the time every time a new question is shown
  this.timer = setInterval(() => {
    this.remainingTime--;
    if (this.remainingTime <= 0) {
      clearInterval(this.timer);
      this.emitAnswer('timeout');
    }
  }, 1000);
}

  onAnswer(answer: string) {
    if (this.selectedAnswer) return; // Prevent multiple answers
    this.selectedAnswer = answer;
    clearInterval(this.timer);
    this.emitAnswer(answer);
  }

  emitAnswer(answer: string) {
    this.answerSelected.emit(answer);
  }

  onSkip() {
    clearInterval(this.timer);
    this.skipQuestion.emit();
  }

  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}
