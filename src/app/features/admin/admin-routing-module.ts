import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddNewCourse } from './add-new-course/add-new-course';
import { StudentList } from './student-list/student-list';
import { Dashboard } from './dashboard/dashboard';

const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    children: [
      {path: 'add-new-course', component: AddNewCourse},
      {path: 'app-student-list', component: StudentList},
      {path: '', redirectTo: 'app-student-list', pathMatch: 'full'}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {

 }
