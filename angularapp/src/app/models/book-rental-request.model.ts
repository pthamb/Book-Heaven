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
status: string; 
comments: string;
}