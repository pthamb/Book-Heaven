# a23b3174-6d8c-4dcf-b11b-cacb8004a234-36ac105b-a43b-4863-9811-09823a283421
https://sonar.server.examly.io/dashboard?id=iamneo-production_a23b3174-6d8c-4dcf-b11b-cacb8004a234-36ac105b-a43b-4863-9811-09823a283421&amp;codeScope=overall


BookHeaven is a comprehensive platform designed to connect users with an extensive 
collection of books available for rental. The application provides a user-friendly experience 
for browsing, renting, and managing book rentals across various genres. With features like 
book descriptions, author details, and cover images, BookHeaven ensures readers can 
explore and choose books that align with their interests. The platform allows users to request 
book rentals, track their rental status, and manage returns seamlessly. BookHeaven aims to 
make reading accessible and enjoyable by offering a curated selection of books and a 
streamlined rental process.
Users of the System:
1. Admin
2. User
Admin Actions: 
Flow Diagram:
2
User Actions:
Flow Diagram:
Modules of the Application: 
Admin:
1. Register 
2. Login 
3. Home
4. Books
5. Rental Requested
6. Feedbacks
User:
1. Register 
2. Login 
3. Home
4. Books
5. Applied Rentals
6. Feedback
Technology Stack
Front End Angular 10+, HTML, CSS
Back End Java, Spring boot, Mysql
Authentication JWT for User Authentication.
Application assumptions:
1. The login page should be the first page rendered when the application loads. 
2. Manual routing should be restricted by implementing Auth Guard, utilizing the 
canActivate interface. For example, if the user enters as 
3
http://localhost:8080/dashboard or http://localhost:8080/user the page should not 
navigate to the corresponding page instead it should redirect to the login page. 
3. Unless logged into the system, the user cannot navigate to any other pages. 
4. Logging out must again redirect to the login page. 
Backend Endpoints:
Controller:
AuthController API Endpoints
Action URL Method Role Response
User Registration /api/register POST All Return response 
code 201 with 
User object on 
successful 
creation or else 
401 and 409 if 
failure
User Login /api/login POST All Return response 
code 201 with 
User object on 
successful 
creation or else 
400, 401 if failure
BookController API Endpoints
Action URL Method Role Response
Add Book /api/books POST Admin Returns 
response code 
201 with the 
Book object on 
successful 
creation or 
400,401 if failure
View Book by ID /api/books/{bookId} GET ALL Returns 
response code 
200 with the 
Book object on 
successful 
retrieval or else 
404 if failure
View All Books /api/books GET ALL Returns 
response code 
200 with a list of 
4
Book objects on 
successful 
retrieval or else 
400 if failure
Update Book /api/books/{bookId} PUT Admin Returns 
response code 
200 with the 
updated Book 
object on 
successful 
update or else 
404 if failure
Delete Book /api/books/{bookId} DELETE Admin Returns 
response code 
200 with the 
deleted Book 
object on 
successful 
deletion or 404
if failure
BookRentalRequestController API Endpoints
Action URL Method Role Response
Add Rental 
Request
/api/bookrentalrequest POST User Returns response 
code 201 with the 
newly created 
BookRentalRequest 
object or 400 if a 
request already 
exists for the same 
book by the user or 
400,401 if failure.
View All 
Rental 
Requests
/api/bookrentalrequest GET Admin Returns response 
code 200 with 
BookRentalRequest 
object on 
successful retrieval 
or 400 if failure.
View 
Rental 
/api/bookrentalrequest/user/{userId} GET User Returns response 
code 200 with a list 
5
Requests 
by User ID
of 
BookRentalRequest
objects for the 
specified user or 
else 404 if failure
View 
Rental 
Request by 
ID
/api/bookrentalrequest/{id} GET Admin , 
User
Returns response 
code 200 with the 
BookRentalRequest 
object on 
successful retrieval
or else 404 if 
failure
Update 
Rental 
Request
/api/bookrentalrequest/{id} PUT Admin Returns response 
code 200 with the 
updated 
BookRentalRequest 
object on 
successful update
or else 404 if 
failure
Delete 
Rental 
Request
/api/bookrentalrequest/{id} DELETE User Returns response 
code 200 with 
deleted 
BookRentalRequest
object within 
response body on 
successful deletion 
or else 404 if 
failure
FeedbackController API Endpoints
Action URL Method Role Response
Create 
Feedback
/api/feedback POST User Returns 
response code 
201 with 
Feedback object 
on successful 
creation or else 
400,401 if 
failure
6
View Feedback 
by Id
/api/feedback/{id} GET Admin, User Returns 
response code 
200 with 
Feedback object 
on successful 
retrieval or else 
404 if failure
View All 
Feedbacks
/api/feedback GET ALL Returns 
response code 
200 with 
List<Feedback> 
object on 
successful 
retrieval or else 
400 if failure
View 
Feedbacks by 
User
/api/feedback/user/{userId} GET User Returns 
response code 
200 with 
List<Feedback> 
object on 
successful 
retrieval or else 
404 if failure
Delete 
Feedback
/api/feedback/{id} DELETE User Returns 
response code 
200 with 
deleted 
Feedback object 
within response 
body on 
successful 
deletion or else 
404 if failure
Backend Folder Structure:
Create folders named as model, repository, service, controller and config inside springapp as 
mentioned in the below screenshot.
7
In config folder, create a class CrosConfig with @Configuration annotation which
implements WebMvcConfigurer to enable CORS functionality and also add all files 
related to JWT.
• In controller folder, create classes named AuthController, BookController, 
BookRentalRequestController, FeedbackController implement REST APIs (Refer the API 
table).
• In repository folder, create the interfaces named as UserRepo, FeedbackRepo, BookRepo, 
BookRentalRequestRepo which extends JpaRepository.
• Ensure adherence to the specified API outlined in the API table, ensuring consistency in class 
names, variables, and folder structure as detailed.
8
9
Model Classes:
Create model folder inside springapp. Inside the model folder create all the classes mentioned
below.
User
This class stores all user information.
• userId: Long (auto-generated, primary key)
• email: String
• password: String
• username: String
• mobileNumber: String
• userRole: String (Admin/User)
10
Book Class
This class stores all information related to books available for rental.
• bookId: Long (auto-generated, primary key)
• title: String (title of the book)
• author: String (author of the book)
• genre: String (genre or category of the book, e.g., Fiction, Non-Fiction)
• description: String (detailed description of the book)
• rentalFee: Double (rental fee for the book)
• isAvailable: Boolean (availability status of the book)
• coverImage: String (@Lob, base64-encoded image string representing the book's cover)
BookRentalRequest Class
This class stores all information related to book rental requests.
• rentalId: Long (auto-generated, primary key)
• user: User (@ManyToOne, @JoinColumn(name="userId")) (represents the user requesting 
the book rental)
• book: Book (@ManyToOne, @JoinColumn(name="bookId")) (represents the book being 
requested for rental)
• requestDate: LocalDate (date when the rental request was submitted)
• returnDate: LocalDate (date when the book is expected to be returned)
• status: String (current status of the request, e.g., Pending, Approved, Returned)
• comments: String (comments or notes related to the request)
Feedback
This class stores all feedback information.
• feedbackId: Long (auto-generated, primary key)
• feedbackText: String
• date: LocalDate
• user: User (@ManyToOne, @JoinColumn(name="userId", nullable=false))
Interfaces to be used:
UserService Interface
Create an interface UserService inside the service folder with the below-mentioned abstract 
methods and provide implementation for these methods in UserServiceImpl class.
• createUser(User user): Creates a new user.
• loginUser(User user): Logs in a user.
BookService Interface
Create an interface BookService inside the service folder with the below-mentioned abstract 
methods and provide implementation for these methods in the BookServiceImpl class.
• addBook(Book book): Adds a new book to the system. This method accepts a Book object 
and handles the logic for persisting it in the database.
• getBookById(Long bookId): Retrieves a book by the specified book ID. It returns an 
Optional<Book> that may contain the corresponding book.
• getAllBooks(): Retrieves a list of all books available in the system. This method returns a 
collection of Book objects.
• updateBook(Long bookId, Book updatedBook): Updates the book identified by the provided 
book ID. It accepts a Book object with updated details to be persisted.
11
• deleteBook(Long bookId): Deletes a book identified by the specified book ID. This method 
returns the Book object that has been deleted or throws an exception if the book is 
referenced in rental requests.
BookRentalRequestService Interface
Create an interface BookRentalRequestService inside the service folder with the below-mentioned 
abstract methods and provide implementation for these methods in the 
BookRentalRequestServiceImpl class.
• getAllBookRentalRequests(): Retrieves a list of all book rental requests in the system. This 
method returns a collection of BookRentalRequest objects.
• getBookRentalRequestsByUserId(Long userId): Retrieves a list of book rental requests 
submitted by a specific user. This method returns a collection of BookRentalRequest objects 
associated with the provided userId.
• getBookRentalRequestById(Long requestId): Retrieves a book rental request by the 
specified request ID. It returns an Optional<BookRentalRequest> that may contain the 
corresponding request.
• addBookRentalRequest(BookRentalRequest request): Adds a new book rental request to 
the system. This method accepts a BookRentalRequest object and handles the logic for 
persisting it in the database.
• updateBookRentalRequest(Long requestId, BookRentalRequest request): Updates the 
book rental request identified by the provided request ID. It accepts a BookRentalRequest 
object with updated details to be persisted.
• deleteBookRentalRequest(Long requestId): Deletes a book rental request identified by the 
specified request ID. This method returns a boolean indicating the success or failure of the 
deletion operation.
FeedbackService Interface
Create an interface FeedbackService inside the service folder with the below-mentioned abstract 
methods and provide implementation for these methods in FeedbackServiceImpl class.
• createFeedback(Feedback feedback): Creates a new feedback.
• getFeedbackById(Long id): Retrieves feedback details by feedback ID.
• getAllFeedbacks(): Retrieves a list of all feedbacks.
• deleteFeedback(Long id): Deletes feedback information by feedback ID.
• getFeedbacksByUserId(Long userId): Retrieves a list of all feedback by user ID.
Frontend Requirements:
• Create a folder named components inside the app to store all the components. 
(Refer project structure screenshots).
• Create a folder named models inside app to store all the model interface.
• Create a folder named as services inside app to implement all the services.
• Create model interface referring the backend entities mentioned in the backend 
requirements accordingly.
• You can create your own components based on the application requirements.
• Import model files, services and components as required.
Project Folder Screenshot: 
12
Services and Models:
13
14
Frontend Models:
User Model:
class User {
userId?: number;
email: string;
password: string;
username: string;
mobileNumber: string;
userRole: string;
}
Login Model:
class Login {
email: string;
password: string;
}
Book Model:
export interface Book {
bookId?: number;
title: string;
author: string;
genre: string;
description: string;
rentalFee: number;
isAvailable: boolean;
coverImage: string;
}
BookRentalRequest Model:
export interface BookRentalRequest {
rentalId?: number;
userId: number; 
bookId: number; 
requestDate: string; 
returnDate: string;
status: string; // Status of the request (e.g., Pending, Approved, Returned)
comments: string; 
}
Feedback Model:
class Feedback {
feedbackId?: number;
userId: number;
feedbackText: string;
date: Date;
}
15
Frontend services: 
• Declare a public property apiUrl to store the backend URL in all the services.
• For example, public apiUrl = 'http://localhost:8080'. Instead of 'localhost', replace it 
with the URL of your workspace port 8080 URL.
• For the API’s to be used please refer the API Table.
• Authorized token to be passed in headers for all end points.
1. AuthService(auth.service.ts):
Create a service name as auth inside app/services folder to implement the following functions.
Methods Overview:
• register(user: User): Observable<any>:
o Use this method to register a new user. It sends a POST request to the '/api/register' 
endpoint with the user data provided as the body.
• login(login : Login): Observable<any>:
o This method is used to authenticate a user by logging them in. It sends a POST 
request to the '/api/login' endpoint with the user's email and password. Upon 
successful login, it stores the JWT token in localStorage and updates the user's role 
and ID using BehaviorSubjects.
2. BookService (book.service.ts)
Create a service named book inside app/services and implement the following functions.
Methods Overview
• getAllBooks(): Observable<Book[]>
o Use this method to fetch all books from the server. It sends a GET request to the 
/api/books endpoint with the authorization token prefixed with 'Bearer' stored in 
local storage.
• getBookById(bookId: number): Observable<Book>
o Use this method to retrieve a book by its ID. It sends a GET request to the 
/api/books/:bookId endpoint with the book ID and the authorization token prefixed 
with 'Bearer' stored in local storage.
• addBook(book: Book): Observable<Book>
o Call this method to add a new book. It sends a POST request to the /api/books 
endpoint with the book data provided as the request body and the authorization 
token prefixed with 'Bearer' stored in local storage.
• updateBook(bookId: number, book: Book): Observable<Book>
o Use this method to update an existing book. It sends a PUT request to the 
/api/books/:bookId endpoint with the book ID and the updated book data provided 
as the request body, along with the authorization token prefixed with 'Bearer' 
stored in local storage.
16
• deleteBook(bookId: number): Observable<void>
o Call this method to delete a book with the specified ID. It sends a DELETE request to 
the /api/books/:bookId endpoint with the book ID and the authorization token 
prefixed with 'Bearer' stored in local storage.
3. BookrentalrequestService (bookrentalrequest.service.ts)
Create a service named bookrentalrequest inside app/services and implement the following 
functions.
Methods Overview
• getAllBookRentalRequests(): Observable<BookRentalRequest[]>
o Use this method to fetch all book rental requests from the server. It sends a GET 
request to the /api/bookrentalrequest endpoint with the authorization token 
prefixed with 'Bearer' stored in local storage.
• getBookRentalRequestsByUserId(userId: number): Observable<BookRentalRequest[]>
o Use this method to retrieve all book rental requests submitted by a specific user. It 
sends a GET request to the /api/bookrentalrequest/user/:userId endpoint with the 
user ID and the authorization token prefixed with 'Bearer' stored in local storage.
• getBookRentalRequestById(rentalId: number): Observable<BookRentalRequest>
o Use this method to fetch a specific book rental request by its ID. It sends a GET 
request to the /api/bookrentalrequest/:rentalId endpoint with the rental ID and the 
authorization token prefixed with 'Bearer' stored in local storage.
• addBookRentalRequest(request: BookRentalRequest): Observable<BookRentalRequest>
o Call this method to create a new book rental request. It sends a POST request to the 
/api/bookrentalrequest endpoint with the request data provided as the request 
body and the authorization token prefixed with 'Bearer' stored in local storage.
• updateBookRentalRequest(rentalId: number, request: BookRentalRequest): 
Observable<BookRentalRequest>
o Use this method to update an existing book rental request. It sends a PUT request to 
the /api/bookrentalrequest/:rentalId endpoint with the rental ID and the updated 
request data provided as the request body, along with the authorization token 
prefixed with 'Bearer' stored in local storage.
• deleteBookRentalRequest(rentalId: number): Observable<void>
o Call this method to delete a book rental request with the specified ID. It sends a 
DELETE request to the /api/bookrentalrequest/:rentalId endpoint with the rental ID 
and the authorization token prefixed with 'Bearer' stored in local storage.
17
4. FeedbackService(feedback.service.ts):
• Create a service name as feedback inside app/services and implement the following 
functions in it.
Methods Overview:
• sendFeedback(feedback: Feedback): Observable<Feedback>:
Use this method to send feedback to the server. It sends a POST request to the 
'/api/feedback' endpoint with the feedback data provided and the authorization 
token prefixed with 'Bearer' stored in localStorage.
• getAllFeedbacksByUserId(userId: number): Observable<Feedback[]>:
o This method retrieves all feedbacks submitted by a specific user. It sends a GET 
request to the '/api/feedback/user/:userId' endpoint with the user ID and the 
authorization token prefixed with 'Bearer' stored in localStorage.
• deleteFeedback(feedbackId: number): Observable<void>:
o Call this method to delete a feedback with the specified ID. It sends a DELETE 
request to the '/api/feedback/:feedbackId' endpoint with the feedback ID and the 
authorization token prefixed with 'Bearer' stored in localStorage.
• getFeedbacks(): Observable<Feedback[]>:
o This method fetches all feedbacks from the server. It sends a GET request to the 
'/api/feedback' endpoint with the authorization token prefixed with 'Bearer' stored 
in localStorage.
Validations:
Client-Side Validation:
• Implement client-side validation using HTML5 attributes and JavaScript to validate user 
input before making API requests.
• Provide immediate feedback to users for invalid input, such as displaying error messages 
near the input fields.
Server-Side Validation:
• Implement server-side validation in the controllers to ensure data integrity.
• Validate user input and API responses to prevent unexpected or malicious data from 
affecting the application.
• Return appropriate validation error messages to the user interface for any validation 
failures.
Exception Handling:
• Implement exception handling mechanisms in the controllers to gracefully handle errors and 
exceptions. Define custom exception classes for different error scenarios, such as API 
communication errors or database errors.
• Log exceptions for debugging purposes while presenting user-friendly error messages to 
users. Record all the exceptions and errors handled store in separate table “ErrorLogs”.
Error Pages:
Create custom error pages for different HTTP status codes (e.g., 404 Not Found, 500 Internal Server 
Error) to provide a consistent and user-friendly error experience. Ensure that error pages contain 
helpful information and guidance for users.
18
Thus, create a reliable and user-friendly web application that not only meets user expectations but 
also provides a robust and secure experience, even when faced with unexpected situations. Error 
page has to be displayed if something goes wrong.
Frontend Screenshots:
• All the asterisk (*) marked fields are mandatory in the form. Make sure to mark all the field names 
with * symbol followed by the validations.
NavBar:
(adminnav component) 
(usernav component) 
Landing Page:
(login component)
19
Component features a heading “BookHeaven" with background image ( background.webp provided 
in image folder under assets)
Common Screens (Admin and User)
Signup Page: 
(signup component)
Clicking "Signup" in the login page will navigate to the registration page for both roles. Please refer 
to the screenshots below for validations.
20
On clicking “Signup” button with empty field will display the validation message.
Regular expressions (Regex) are also included to validate email formats, mobile numbers, and to 
ensure password matching.
21
When the "Signup" button is clicked for valid data, upon successful completion, a modal will appear, 
prompting users to click the "Ok" button. Upon clicking this button, users will be directed to the login 
page, signifying a successful signup process.
Login Page
(login component)
This page is used for logging in to the application. On providing the valid email and password, the 
user will be logged in.
22
Perform validations for email and password fields.
On clicking “Login” button with empty field will display the validation message.
Regex validation:
23
Display the error message for Invalid Email or Password:
On Clicking the “Login” button, user will be navigated to the (adminnav or usernav component) 
based on their roles.
Admin side:
(adminnav component)
Upon successful login, if the user is an User, the (usernav component) will be displayed. If the user is 
Admin, the (adminnav component) will be displayed. Additionally, the role-based navigation bar will 
also display login information such as the username and role.
24
homePage Component: This page is used to display the information about BookHeavenApp 
application. On clicking the ‘Home’ tab, user can view the information about the application.(
background.webp provided in images folder under assets)
Admins can navigate to other pages by clicking on the menu available in the navigation bar.
25
On hovering over the "Books" item in the navbar, a submenu should appear with options to 
"Add Book" and "View Books".
Clicking on "Add Book" will navigate to the adminbook component, which displays a form 
with the heading "Create New Book". 
26
Perform validations for all the form fields.
27
Clicking the "Add Book" button with empty fields will display a validation message stating "All 
fields are required".
28
Upon clicking the "Add Book" button, if the operation is successful, a popup message 
saying, "Book Added Successfully!" should be displayed.
29
On Clicking the “Ok” button a book is added to the system and navigate to adminviewbook
component
Admin View Book
On hovering over the "Books" item in the navbar, a submenu should appear with options to 
"Add Book" and "View Books".
Clicking on "View Books" will navigate to the adminviewbook component, which displays all 
book details in a table format with the heading "Books". Additionally, a search feature is 
provided to search based on Book Title and filter based on genres
If no data is available, then "Oops! No records found" should be displayed.
30
Clicking the edit button will navigate to the adminbook component, which displays an 
editing form with pre-populated book data of the selected book. This form also contains a 
"Back" button that will navigate to the adminviewbook component. Validations are performed 
for all the form fields.
Upon clicking the "Update Book" button, if the operation is successful, a popup saying "Book
Updated Successfully!" will be displayed. Clicking "OK" will redirect to the adminviewbook
component.
31
Clicking the “Make Unavailable” button toggles the book's availability status, updating it 
accordingly, and vice versa.
32
On clicking “Show Cover Image” will display the cover image with X symbol.
Clicking on “X” symbol will close the popup modal.
On clicking the "Delete" button, a pop-up should be displayed with confirmatory message to 
delete the data.
Clicking “Yes, Delete” button will delete the record. Clicking “Cancel” button will close the 
popup.
33
After successful deletion, the table should be refreshed as mentioned in the above images.
Admin View Rental Requested 
Clicking on "Rental Requests" from the navbar will navigate to the 
adminviewappliedrequest component, which displays all rentals requested by all users.
If no data is available, then "Oops! No records found" should be displayed.
If data is available, the rental requested by all users will be displayed in table format. 
Additionally, features such as the admin being able to search based on Book Title and filter 
the data based on Status.
34
The admin can approve or reject user requests by clicking on the "Approve" or "Reject" 
button, respectively.
Clicking on "Show More" will display additional details in a popup modal.
35
Clicking on the "X" sign will close the modal.
Admin View Feedbacks:
Clicking on "Feedbacks" from the navbar will navigate to the adminviewfeedback 
component, which displays all feedbacks posted by all users.
If no data is available, then "No data found" should be displayed.
If data is available, the feedbacks posted by all users will be displayed in table format.
36
Clicking on "Show Profile" will display additional details about the user in pop-up modal.
On clicking the "Close" button, will close the pop-up modal displayed.
On clicking the "Logout" button, a pop-up should be displayed with confirmatory message to 
logout the user.
37
Clicking "Yes, Logout" will navigate to the login component.
User side:
Upon successful login, if the user is an admin, the (adminnav component) will be displayed. If the 
user is a regular user, the (usernav component) will be displayed. Additionally, the role-based 
navigation bar will also display login information such as the username and role.
38
homePage Component: This page is used to display the information about BookHeaven application. 
On clicking the ‘Home’ tab, user can view the information about the application.( background.webp 
provided in images folder under assets)
User View Book:
On hovering over the "Books" item in the navbar, a submenu should appear with options to " View 
Books " and "My Rentals".
39
Clicking on "View Books" from the navbar will navigate to the userviewbooks component, 
which displays all books posted by admin.
If no data is available, then "Oops! No records found" should be displayed.
40
If the user has applied for the Rental, it will display as "Rented"; otherwise, it will display 
"Rent".
Rent Button can be access only if Book Status is in available or else disable it.
Clicking on “Show Cover Image”, will display cover image in popup modal.
Clicking the "Rent" button will navigate to the useraddrequest component, which displays 
a form with the heading " Book Rental Request Form". Additionally, it includes a "Back" 
button, which, when clicked, moves back to the userviewbooks component
41
Perform validations for all the form fields.
Clicking the "Submit" button with empty fields will display a validation message stating "All 
fields are required".
42
Upon clicking the "Submit" button with valid data, if the operation is successful, a popup 
message saying "Successfully Submitted!" should be displayed.
Clicking "Ok" will redirect to the userviewappliedrequest component. If the user has 
applied for the Rental, it will display as "Rented"; otherwise, it will display "Rent".
43
User Applied Requests:
On hovering over the "Books" item in the navbar, a submenu should appear with options to " View 
Books" and "My Rentals".
Clicking on "My Rentals" from the navbar will navigate to the userviewappliedrequest
component, which displays the user's request for book rental.
If no data is available, then "Oops! No records Found" should be displayed.
44
If data is available, the rental requested will be displayed in table format. Additionally, 
features such as the user being able to search based on Book Title.
Clicking on “Show More” will display additional details about the request in pop-up modal.
45
On clicking “X” will close the popup – modal displayed.
On clicking the "Delete" button, a pop-up should be displayed with confirmatory message to 
delete the data.
Clicking "Yes, Delete" will delete the applied request for rental, and the change will be 
automatically reflected.
User Feedback:
On hovering over the "Feedback" item in the navbar, a submenu should appear with options 
to "Post Feedback" and "My Feedbacks".
Clicking on "Post Feedback" will navigate to the useraddfeedback component, which 
displays the form to post feedback with heading as "Add Feedback"
46
Clicking the "Submit" button with empty textarea will display a validation message stating 
"Feedback is required".
Upon clicking the "Submit" button, if the operation is successful, a popup message saying 
"Successfully Added!" should be displayed.
47
Clicking the "Ok" button will close the popup, and the same useraddfeedback component
will be displayed.
User view Feedback: 
On hovering over the "Feedback" item in the navbar, a submenu should appear with options 
to "Post Feedback" and "My Feedbacks".
Clicking on "My Feedbacks" will navigate to the userviewfeedback component, which 
displays posted feedback with heading as "My Feedback"
48
On clicking the "Delete" button, a pop-up should be displayed with confirmatory message to 
delete the data.
Clicking "Yes, Delete" will delete the feedback posted, and the change will be automatically 
reflected.
On clicking the "Logout" button, a pop-up should be displayed with confirmatory message to 
logout the user.
49
Clicking "Yes, Logout" will navigate to the login component.
error component
This page displays an error message stating "Something Went Wrong".
50
Platform Prerequisites (Do’s and Don’ts):
1. The angular app should run in port 8081.
2. The springapp should run in port 8080.
3. To incorporate Spring Security into the application, utilize either basic authentication or JWT 
authentication within the project workspace. For auto-evaluation purpose, before 
submitting the code, please verify that all security-related files, including the security 
dependency in the pom.xml, have been commented out. Alternatively, include GET: 
“/api/books”and GET: “/api/feedback” APIs in permitAll() in the security config to allow all 
users toaccess the APIs
Key points to remember:
1. The id (for frontend) and attributes(backend) mentioned in the SRS should not be modified 
at any cost. Failing to do may fail test cases.
2. Remember to check the screenshots provided with the SRS.
3. Strictly adhere to the proper project scaffolding (Folder structure), coding conventions, 
method definitions and return types.
4. Adhere strictly to the endpoints mentioned in API endpoints section.
5. Don't delete any files in a project environment.
HOW TO RUN THE PROJECT:
BACKEND:
Open the terminal and follow the commands below.
• cd springapp
To run the application in port 8080
• mvn spring-boot: run
If the same error persists clean the project and build again
To Work with MysqlServer:
(Open a New Terminal) type the below commands
mysql -u root –protocol=tcp -p
password: examly







































































































































































































































































































































































































































































































































































































































































































































































































































