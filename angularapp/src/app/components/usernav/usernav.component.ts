import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usernav',
  templateUrl: './usernav.component.html',
  styleUrls: ['./usernav.component.css']
})
export class UsernavComponent implements OnInit {

  username: string = localStorage.getItem('username') || 'User';
  role: string = localStorage.getItem('role') || 'User';

  constructor(private router: Router) {}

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
