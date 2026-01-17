import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private baseUrl = 'http://localhost:3000';

  //Get All Courses
  getCourses() : Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/courses`);
  }

  //Add New Course
  addCourse(course : Course) : Observable<Course> {
    return this.http.post<Course>(`${this.baseUrl}/courses`, course);
  }

  //Get Course By ID
  getCourseById(id: number) : Observable<Course> {
    return this.http.get<Course>(`${this.baseUrl}/courses/${id}`);
  }

  //Add Student to Course
  addStudent(student: Student) : Observable<Student> {
    return this.http.post<Student>(`${this.baseUrl}/students`, student);
  }

  //get Students
  getStudents() : Observable<Student[]> {
    return this.http.get<Student[]>(`${this.baseUrl}/students`);
  }

  constructor(private http:HttpClient) { }
}
