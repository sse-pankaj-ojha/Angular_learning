import { Component, OnInit } from '@angular/core';
import { Course } from '../models/course.model';
import { CourseService } from '../services/course-service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-courses-detail',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './courses-detail.html',
  styleUrl: './courses-detail.css',
})
export class CoursesDetail implements OnInit {

  ngOnInit(): void {
    
  }
  course: Course | null = null;

  constructor(private courseService: CourseService, private route: ActivatedRoute) {
    this.route.paramMap.subscribe(paramMap  => {
        const idStr =  paramMap.get('id');
        if (idStr) {
            this.loadCourseById(+idStr);
        }
    });
  }
  
  loadCourseById(id: number): void {
    this.courseService.getCourseById(id).subscribe({
      next: (data: Course) => {
        this.course = data;
      },
      error: (error) => {
        console.error('Error fetching course by ID:', error);
      }
    });
  }
}
