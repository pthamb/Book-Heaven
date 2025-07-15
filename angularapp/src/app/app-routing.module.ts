import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { UserviewbooksComponent } from './components/userviewbooks/userviewbooks.component';
import { UseraddrequestComponent } from './components/useraddrequest/useraddrequest.component';
import { UserviewappliedrequestComponent } from './components/userviewappliedrequest/userviewappliedrequest.component';

const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'register',component:SignupComponent},
  {path:'userviewbooks' , component: UserviewbooksComponent},
  {path: 'useraddrequest' , component: UseraddrequestComponent},
  {path: 'userviewappliedrequest' , component: UserviewappliedrequestComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
