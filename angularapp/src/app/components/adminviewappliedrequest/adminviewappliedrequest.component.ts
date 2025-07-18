import { Component, OnInit } from '@angular/core';
import { BookRentalRequest } from 'src/app/models/book-rental-request.model';
import { BookService } from 'src/app/services/book.service';
import { BookrentalrequestService } from 'src/app/services/bookrentalrequest.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-adminviewappliedrequest',
  templateUrl: './adminviewappliedrequest.component.html',
  styleUrls: ['./adminviewappliedrequest.component.css']
})
export class AdminviewappliedrequestComponent implements OnInit {

rentalRequests: BookRentalRequest[] = [];
filteredRequests: BookRentalRequest[] = [];
searchTitle: string = '';
selectedStatus: string = '';
selectedRequest: BookRentalRequest | null = null;
showModal:boolean=false;

constructor(private rentalService: BookrentalrequestService) {}

ngOnInit(): void {
  this.getAllRequests();
}

getAllRequests(): void {
  this.rentalService.getAllBookRentalRequests().subscribe({
    next: (res) => {
      this.rentalRequests = res;
      this.filteredRequests = res;
    },
    error: (err) => {
      console.error('Error fetching rental requests', err);
    }
  });
}

onSearch(): void {
  this.applyFilters();
}

onStatusChange(): void {
  this.applyFilters();
}

applyFilters(): void {
  this.filteredRequests = this.rentalRequests.filter(req => {
    const matchesTitle = this.searchTitle
      ? req.book?.title?.toLowerCase().includes(this.searchTitle.toLowerCase())
      : true;

    const matchesStatus = this.selectedStatus
      ? req.status === this.selectedStatus
      : true;

    return matchesTitle && matchesStatus;
  });
}

clearFilters(): void {
  this.searchTitle = '';
  this.selectedStatus = '';
  this.filteredRequests = [...this.rentalRequests];
}

openModal(request: BookRentalRequest): void {
  this.selectedRequest = request;
  console.log("selectedRequest:",this.selectedRequest);
  this.showModal=true;
}

closeModal(): void {
  this.selectedRequest = null;
  this.showModal=false;
  
}

updateStatus(request: BookRentalRequest ,newStatus: string): void {
  // if (!this.selectedRequest) return;

  const updatedRequest = {status: newStatus };

  this.rentalService.updateBookRentalRequest(request.rentalId!, newStatus).subscribe({
    next: (res) => {
     request.status = newStatus; // Update locally for modal view
      // const index = this.rentalRequests.findIndex(r => r.rentalId === res.rentalId);
      // if (index !== -1) {
      //   this.rentalRequests[index].status = newStatus;
      // }
      this.applyFilters(); // refresh filters
    },
    error: (err) => {
      console.error('Error updating status', err);
      alert('Failed to update status');
    }
  });
}
}