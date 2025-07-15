import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UserviewbooksComponent } from './components/userviewbooks/userviewbooks.component';
import { UseraddrequestComponent } from './components/useraddrequest/useraddrequest.component';
import { UserviewappliedrequestComponent } from './components/userviewappliedrequest/userviewappliedrequest.component';

const routes: Routes = [
  
  
  { path: 'userviewbooks', component: UserviewbooksComponent },
  { path: 'useraddrequest', component: UseraddrequestComponent },
  { path: 'userviewappliedrequest', component: UserviewappliedrequestComponent },
  // { path: '',redirectTo:'/userviewbooks', pathMatch:'full'}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
