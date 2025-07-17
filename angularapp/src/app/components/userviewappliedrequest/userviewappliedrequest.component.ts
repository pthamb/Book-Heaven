import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// import { log } from 'console';
import { UserStoreService } from 'src/app/heplers/user-store.service';
import { BookRentalRequest } from 'src/app/models/book-rental-request.model';
import { Book } from 'src/app/models/book.model';
import { AuthService } from 'src/app/services/auth.service';
import { BookrentalrequestService } from 'src/app/services/bookrentalrequest.service';

@Component({
  selector: 'app-userviewappliedrequest',
  templateUrl: './userviewappliedrequest.component.html',
  styleUrls: ['./userviewappliedrequest.component.css']
})
export class UserviewappliedrequestComponent implements OnInit {

  requests: BookRentalRequest[] = [];
  filteredRequests: BookRentalRequest[] = [];
  searchQuery: string = '';

  selectedRequest: BookRentalRequest | null = null;
  showModal: boolean = false;

  showDeleteConfirm: boolean = false;
  confirmDeleteIndex: number | null = null;

  constructor(
    private rt: Router,
    private bookrentalrequest: BookrentalrequestService,
    private authService: AuthService,
    private userStore: UserStoreService
  ) {}

  ngOnInit(): void {
    const userId = this.userStore.authUser.userId;
    if (userId) {
      this.bookrentalrequest.getBookRentalRequestsByUserId(userId).subscribe({
        next: (data) => {
          this.requests = data;
          this.filteredRequests = [...this.requests];
        },
        error: (err) => {
          console.error('Error fetching rental requests:', err);
        }
      });
    }
  }

  filterRequests(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredRequests = this.requests.filter(req =>
      req.book.title?.toLowerCase().includes(query)
    );
  }

  selectedImage;

  showMore(request: BookRentalRequest): void {
    this.selectedRequest = request;
    this.selectedImage= 'data:image/jpeg;base64,' + request.book.coverImage
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  deleteRequest(index: number): void {
    this.confirmDeleteIndex = index;
    console.log("deleteRequest:",this.confirmDeleteIndex);
    this.showDeleteConfirm = true;
  }

  confirmDelete(): void {
    console.log("confirmDelete:",this.confirmDeleteIndex)
    if (this.confirmDeleteIndex !== null) {
      const deletedRequest:BookRentalRequest = this.requests[this.confirmDeleteIndex];
      console.log("deleterequest:",deletedRequest);
      this.bookrentalrequest.deleteBookRentalRequest(deletedRequest.rentalId!).subscribe(()=>{
          deletedRequest.book.isAvailable = true;
          this.requests.splice(this.confirmDeleteIndex!, 1);
          this.filteredRequests = [...this.requests];
          this.confirmDeleteIndex = null;
          this.showDeleteConfirm = false;
          alert("Deleted Successfully!")
        }
      );
    }
  }

  cancelDelete(): void {
    this.confirmDeleteIndex = null;
    this.showDeleteConfirm = false;
  }
}




