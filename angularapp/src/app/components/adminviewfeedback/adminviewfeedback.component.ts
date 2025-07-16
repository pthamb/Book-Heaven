import { Component, OnInit } from '@angular/core';
import { Feedback } from 'src/app/models/feedback.model';
import { User } from 'src/app/models/user.model';
import { FeedbackService } from 'src/app/services/feedback.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-adminviewfeedback',
  templateUrl: './adminviewfeedback.component.html',
  styleUrls: ['./adminviewfeedback.component.css']
})
export class AdminviewfeedbackComponent implements OnInit {

  
feedbacks: Feedback[] = [];
selectedUser: User | null = null;
showModal: boolean = false;

  constructor(private feedbackService: FeedbackService, private userService: UserService) { }

  ngOnInit(): void {
    this.loadFeedbacks();
  }

  
loadFeedbacks(): void {
  this.feedbackService.getFeedbacks().subscribe((res) => this.feedbacks = res,
    (err) => console.error('Error loading feedbacks', err)
  );
}

showUserProfile(userId: number): void {
  this.userService.getUserById(userId).subscribe((user) => {
      this.selectedUser = user;
      this.showModal = true;
    },
    (err) => console.error('Error loading user profile', err)
  );
}

closeModal(): void {
  this.showModal = false;
  this.selectedUser = null;
}



}
