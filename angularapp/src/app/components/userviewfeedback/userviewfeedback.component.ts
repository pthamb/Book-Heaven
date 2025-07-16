import { Component, OnInit } from '@angular/core';
import { UserStoreService } from 'src/app/heplers/user-store.service';
import { Feedback } from 'src/app/models/feedback.model';
import { AuthService } from 'src/app/services/auth.service';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-userviewfeedback',
  templateUrl: './userviewfeedback.component.html',
  styleUrls: ['./userviewfeedback.component.css']
})
export class UserviewfeedbackComponent implements OnInit {

  feedbacks: Feedback[] = [];
  userId: number | null = null;

  selectedFeedbackIndex: number | null = null;
  showDeleteConfirm: boolean = false;

  constructor(
    private feedbackService: FeedbackService,
    private authService: AuthService,
    private userStore:UserStoreService
  ) {}

  ngOnInit(): void {
    this.userId = this.userStore.authUser.userId;
    if (this.userId) {
      this.feedbackService.getFeedbacks().subscribe({
        next: (data) => {
          this.feedbacks = data.filter(fb => fb.user.userId === this.userId);
        },
        error: (err) => {
          console.error('Error fetching feedbacks:', err);
        }
      });
    }
  }

  deleteFeedback(index: number): void {
    this.selectedFeedbackIndex = index;
    this.showDeleteConfirm = true;
  }

  confirmDelete(): void {
    if (this.selectedFeedbackIndex !== null) {
      const feedbackId = this.feedbacks[this.selectedFeedbackIndex].feedbackId!;
      this.feedbackService.deleteFeedback(feedbackId).subscribe({
        next: () => {
          this.feedbacks.splice(this.selectedFeedbackIndex!, 1);
          this.selectedFeedbackIndex = null;
          this.showDeleteConfirm = false;
        },
        error: (err) => {
          console.error('Error deleting feedback:', err);
          alert('Failed to delete feedback. Please try again.');
        }
      });
    }
  }

  cancelDelete(): void {
    this.selectedFeedbackIndex = null;
    this.showDeleteConfirm = false;
  }

}
