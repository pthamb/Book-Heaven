import { Component, OnInit } from '@angular/core';
import { UserStoreService } from 'src/app/heplers/user-store.service';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnInit {

  constructor(private userstoreservice:UserStoreService) { }

  ngOnInit(): void {
  }

  value:boolean;

 role:string= this.userstoreservice.authUser.userRole


  

}
