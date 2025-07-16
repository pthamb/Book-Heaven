import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Feedback } from '../models/feedback.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  baseUrl='https://ide-ebfbaaccbfefcafcdfceedcdaacbaba.project.examly.io/proxy/8080/api';
  constructor(private http:HttpClient) { }

  private createAuthHeaders():HttpHeaders{
    const token=localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
  }

  sendFeedback(feedback:Feedback):Observable<Feedback>{
    return this.http.post<Feedback>(`${this.baseUrl}/feedback`,feedback,{headers:this.createAuthHeaders()});
  }
  getAllFeedbacksByUserId(userId:number):Observable<Feedback[]>{
    return this.http.get<Feedback[]>(`${this.baseUrl}/feedback/user/${userId}`,{headers:this.createAuthHeaders()});
  }
  deleteFeedback(feedbackId:number):Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/feedback/${feedbackId}`,{headers:this.createAuthHeaders()});
  }
  getFeedbacks():Observable<Feedback[]>{
    return this.http.get<Feedback[]>(`${this.baseUrl}/feedback`,{headers:this.createAuthHeaders()});
  }
}
