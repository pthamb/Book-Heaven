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
import { AdminnavComponent } from './components/adminnav/adminnav.component';
import { UsernavComponent } from './components/usernav/usernav.component';
import { UseraddrequestComponent } from './components/useraddrequest/useraddrequest.component';

const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'',component:LoginComponent,pathMatch:'full'},
  {path:'register',component:SignupComponent},
  {path:'bookrentalrequest', component:AdminviewappliedrequestComponent},
  {path:'adminBook/:bookId',component:AdminbookComponent},
  {path:'home',component:HomePageComponent},
  {path:'adminBook',component:AdminbookComponent},
  {path:'adminViewBook',component:AdminviewbookComponent},
  {path:'adminfeedback',component:AdminviewfeedbackComponent},
  {path:'useraddFeedback',component:UseraddfeedbackComponent},
  {path:'useraddrequest',component:UseraddrequestComponent},
  {path:'userviewApplied',component:UserviewappliedrequestComponent},
  {path:'userviewBook',component:UserviewbooksComponent},
  {path:'userviewFeedback',component:UserviewfeedbackComponent},
  {path:'adminav',component:AdminnavComponent},
  {path:'usernav',component:UsernavComponent},
  {path:'**',component:ErrorComponent},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
