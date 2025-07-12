export interface BookRentalRequest{
rentalId?: number;
userId: number; 
bookId: number; 
requestDate: string; 
returnDate: string;
status: string; // Status of the request (e.g., Pending, Approved, Returned)
comments: string;
}