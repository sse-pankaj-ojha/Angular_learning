import { Component , OnInit} from '@angular/core';
import { CourseCard } from '../course-card/course-card';
import { Course } from '../models/course.model';
import { CourseService } from '../services/course-service';

@Component({
  selector: 'app-courses-list',
  imports: [CourseCard],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css',
})
export class CoursesList implements OnInit {
  courseTitle: string = "Availabe Courses List";
  wishlist:Course[] = [];
  courses : Course[] = [];

  constructor(private courseService : CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe({
      next: (data: Course[]) => {
        this.courses = data;
      },
      error: (error) => {
        console.error('Error fetching courses:', error);
      }
    });
  }

  onCourseEnrolled(course: Course): void{
    alert(`Enrolled in course: ${course.title}`);
  }

  onCourseWishlisted(course: Course): void{
    this.wishlist.push(course);
  }
}
