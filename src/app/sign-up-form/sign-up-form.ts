import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseService } from '../services/course-service';
import { Course } from '../models/course.model';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-sign-up-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sign-up-form.html',
  styleUrl: './sign-up-form.css',
})
export class SignUpForm implements OnInit {

  signUpForm! : FormGroup;
  courses : Course[] = [];
  submissionSuccess: boolean = false;
  submissionError: string = '';

  constructor(private formBuilder : FormBuilder, private courseService : CourseService) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      enrolledCourseId: [null, [Validators.required]]
    });

    this.courseService.getCourses().subscribe({
      next: (data: Course[]) => {
        this.courses = data;
      },
      error: (error) => {
        console.error('Error fetching courses:', error);
      }
    });
  }

  get name(){
    return this.signUpForm.get('name');
  }

  get email(){
    return this.signUpForm.get('email');
  }

  get enrolledCourseId(){
    return this.signUpForm.get('enrolledCourseId');
  }

  onSubmit(): void{
    if(this.signUpForm.invalid) return;

    const newStudent: Student = {
      id:0,
      name : this.signUpForm.value.name,
      email : this.signUpForm.value.email,
      enrolledCourseIds : [this.signUpForm.value.enrolledCourseId]
    };

    this.courseService.addStudent(newStudent).subscribe({
      next: (data: Student) => {
        this.submissionSuccess = true;
        this.submissionError = '';
        this.signUpForm.reset();
      },
      error: (error) => {
        this.submissionError = 'Error submitting the form. Please try again.';
        this.submissionSuccess = false;
        console.error('Error adding student:', error);
      }
    });
  }
}
