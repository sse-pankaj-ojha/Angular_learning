import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../../services/course-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Course } from '../../../models/course.model';

@Component({
  selector: 'app-add-new-course',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-new-course.html',
  styleUrl: './add-new-course.css',
})
export class AddNewCourse implements OnInit {

  addcourseForm! : FormGroup;
  courses : Course[] = [];
  submissionSuccess: boolean = false;
  submissionError: string = '';

  constructor(private courseService : CourseService, private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.addcourseForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [null, [Validators.required, Validators.min(0)]],
      date: ['', [Validators.required]],
      img: ['', [Validators.required]],
      soldOut: [false],
      duration: [null]
    });
  }

  onSubmit(): void {
    if (this.addcourseForm.invalid) {
      return;
    }
    const newCourse: Course = {
      id: 0,
      title: this.addcourseForm.value.title,
      description: this.addcourseForm.value.description,
      price: this.addcourseForm.value.price,
      date: this.addcourseForm.value.date,
      img: this.addcourseForm.value.img,
      soldOut: this.addcourseForm.value.soldOut,
      duration: '',
    };

    this.courseService.addCourse(newCourse).subscribe({
      next: (data: Course) => {
        this.submissionSuccess = true;
        this.addcourseForm.reset();
      },
      error: (error) => {
        this.submissionError = 'Error adding course: ' + error.message;
      }
    });
  }

  get title(){
    return this.addcourseForm.get('title');
  }

  get description(){
    return this.addcourseForm.get('description');
  }

  get price(){
    return this.addcourseForm.get('price');
  }

  get date(){
    return this.addcourseForm.get('Date');
  }

  get duration(){
    return this.addcourseForm.get('duration');
  }

  get imageUrl(){
    return this.addcourseForm.get('imageUrl');
  }


}
