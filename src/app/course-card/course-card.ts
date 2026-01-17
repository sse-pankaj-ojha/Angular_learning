import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Course } from '../models/course.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-course-card',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCard {
  @Input() course?: Course;
  @Output() enroll = new EventEmitter<any>();
  @Output() addToWishlist = new EventEmitter<any>();

  constructor(private router : Router) {}

  enrollCourse() : void{
    this.enroll.emit(this.course);
  }

  whislist(): void{
    this.addToWishlist.emit(this.course);
  }

  viewDetails(id : number):void {
    this.router.navigate(['/courses', id]);
  }

}
