export interface BookRentalRequest{
rentalId?: number;
user:{
    userId: number;
    username: string;
}; 
book:{
    bookId:number;
    title:string;
    author:string;
    isAvailable:boolean;
    coverImage: string;
};
requestDate: string; 
returnDate: string;
status: string; // Status of the request (e.g., Pending, Approved, Returned)
comments: string;
}