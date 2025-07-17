import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserStoreService } from 'src/app/heplers/user-store.service';

@Component({
  selector: 'app-usernav',
  templateUrl: './usernav.component.html',
  styleUrls: ['./usernav.component.css']
})
export class UsernavComponent implements OnInit {

  // username: string = localStorage.getItem('username') || 'User';
  // role: string = localStorage.getItem('role') || 'User';

  constructor(private router: Router, private userStore:UserStoreService) {}

  username: string = this.userStore.authUser.username || 'User';
  role: string = this.userStore.authUser.userRole || 'User';

  logout(): void {
    const confirmLogout = confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      localStorage.clear();
      this.router.navigate(['/login']);
    }
  }


  ngOnInit(): void {
  }

}
