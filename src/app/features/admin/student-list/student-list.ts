import { Component, OnInit } from '@angular/core';
import { Student } from '../../../models/student.model';
import { Course } from '../../../models/course.model';
import { CourseService } from '../../../services/course-service';

@Component({
  selector: 'app-student-list',
  imports: [],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {
  students: Student[] = [];
  courses: Course[] = [];
  errorMessage: string ='';
  loading: boolean = false;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.fetchStudents();
    this.fetchCourses();
  }

  getCourseTitle(courseId: number): string {
    const course = this.courses.find(c => c.id == courseId);
    return course ? course.title : 'Unknown Course';
  }

  fetchCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (data: Course[]) => { 
        this.courses = data;
      },
      error: (error) => {
        this.errorMessage = 'Error fetching courses: ' + error.message;
      }
    });
  }

  fetchStudents(): void {
    this.loading = true;
    this.courseService.getStudents().subscribe({
      next: (data: Student[]) => {
        this.students = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error fetching students: ' + error.message;
        this.loading = false;
      }
    });
  }
}
