import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { AddNewCourse } from './add-new-course/add-new-course';
import { StudentList } from './student-list/student-list';
import { Dashboard } from './dashboard/dashboard';


@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    AddNewCourse,
    StudentList,
    Dashboard
  ]
})
export class AdminModule { }
