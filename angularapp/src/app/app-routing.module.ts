import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { AdminviewappliedrequestComponent } from './components/adminviewappliedrequest/adminviewappliedrequest.component';
import { AdminbookComponent } from './components/adminbook/adminbook.component';
import { HomePageComponent } from './components/home-page/home-page.component';
import { AdminviewbookComponent } from './components/adminviewbook/adminviewbook.component';
import { UserviewfeedbackComponent } from './components/userviewfeedback/userviewfeedback.component';
import { AdminviewfeedbackComponent } from './components/adminviewfeedback/adminviewfeedback.component';
import { ErrorComponent } from './components/error/error.component';
import { UseraddfeedbackComponent } from './components/useraddfeedback/useraddfeedback.component';
import { UserviewappliedrequestComponent } from './components/userviewappliedrequest/userviewappliedrequest.component';
import { UserviewbooksComponent } from './components/userviewbooks/userviewbooks.component';

const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'register',component:SignupComponent},
  {path:'bookrentalrequest', component:AdminviewappliedrequestComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
