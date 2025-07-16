import { Component, OnInit } from '@angular/core';
import { UserStoreService } from 'src/app/heplers/user-store.service';
import { Feedback } from 'src/app/models/feedback.model';
import { AuthService } from 'src/app/services/auth.service';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-useraddfeedback',
  templateUrl: './useraddfeedback.component.html',
  styleUrls: ['./useraddfeedback.component.css']
})
export class UseraddfeedbackComponent implements OnInit {
  feedbackText: string = '';
  showSuccessModal: boolean = false;

  constructor(
    private feedbackService: FeedbackService,
    private authService: AuthService,
    private userStore:UserStoreService
  ) {}

  submitFeedback(): void {
    const userId = this.userStore.authUser.userId;
    const username =  this.userStore.authUser.username
  
    console.log("username:",username);

    if (this.feedbackText.trim() && userId && username) {
      const feedback: Feedback = {
        user: {
          userId: userId,
          username: username
        },
        feedbackText: this.feedbackText,
        date: new Date()
      };

      this.feedbackService.sendFeedback(feedback).subscribe({
        next: () => {
          this.showSuccessModal = true;
        },
        error: (err) => {
          console.error('Error submitting feedback:', err);
          alert('Failed to submit feedback. Please try again.');
        }
      });
    } else {
      alert('User information is missing. Please log in again.');
    }
  }

  closeModal(): void {
    this.showSuccessModal = false;
  }

  ngOnInit(): void {
  }

}













