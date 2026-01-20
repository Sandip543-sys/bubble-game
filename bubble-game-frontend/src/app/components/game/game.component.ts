import { Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { BubbleComponent } from '../bubble/bubble.component';
import { HeaderComponent } from '../header/header.component';
import { GameStateService } from '../../state/game-state.service';
import { QuestionModalComponent } from '../question-modal/question-modal.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss'],
  standalone: true,
  imports: [BubbleComponent,
            CommonModule,
            HeaderComponent,
            QuestionModalComponent
  ], // Ensure this is included
})
export class GameComponent implements OnInit {
  username: string = '';
  selectedTopic: string = '';
  bubbles: any[] = [];
  points: number = 0;
  accuracy: number = 0;
  timeElapsed: number = 0;
  currentQuestion: any = null;
  showQuestionModal = false;

  constructor(private gameService: GameService, public state: GameStateService) {}

  ngOnInit(): void {
    this.createBubbles();
  }

  createBubbles() {
  const bubbleCount = 5 + Math.floor(Math.random() * 4);
  this.bubbles = Array.from({ length: bubbleCount }, (_, index) => ({
    id: index,
    color: `hsl(${Math.random() * 360}, 100%, 60%)`,
    size: 50 + Math.random() * 30, // Random size between 50 and 80
    top: `${Math.random() * 80}`,  // Random position
    left: `${Math.random() * 80}`, // Random position
  }));
}

  onBubbleClick(bubbleId: number) {
    this.gameService.getQuestion().subscribe((question) => {
      this.currentQuestion = question;
      this.showQuestionModal = true;
    });
  }

  onAnswerSelected(answer: string) {
    // Handle answer logic
    const correctAnswer = this.currentQuestion.correct_answer;
    if (answer === correctAnswer) {
      this.points++;
      this.removeBubble();
    } else {
      this.points--;
      this.addBubble();
    }
    this.state.recomputeAccuracy();
    this.showQuestionModal = false; // Hide modal after selection
    this.createBubbles(); // Recreate bubbles after each question
  }

  onSkipQuestion() {
    this.points = Math.max(0, this.points);
    this.addBubble(); // Add penalty bubble
    this.showQuestionModal = false; // Hide modal
    this.createBubbles(); // Recreate bubbles
  }

  addBubble() {
    this.bubbles.push({
      id: this.bubbles.length,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      size: 50 + Math.random() * 30,
    });
  }

  removeBubble() {
    this.bubbles.pop();
  }

  updateAccuracy() {
    this.accuracy = Math.max(0, Math.floor((this.points / this.bubbles.length) * 100));
  }

  checkGameStatus() {
    if (this.bubbles.length === 0) {
      alert('You won!');
    } else if (this.bubbles.length > 20) {
      alert('Game Over!');
    }
  }
}
