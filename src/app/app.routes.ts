import { Routes } from '@angular/router';
import { CoursesList } from './courses-list/courses-list';
import { About } from './about/about';
import { SignUpForm } from './sign-up-form/sign-up-form';
import { CoursesDetail } from './courses-detail/courses-detail';

export const routes: Routes = [
    {path: '', redirectTo: 'courses', pathMatch: 'full'},
    {path: 'about', component: About},
    {path: 'sign-up', component: SignUpForm},
    {path: 'courses', component: CoursesList},
    {path: 'courses/:id', component: CoursesDetail},
    {
        path: 'admin',
        loadChildren: () => import('./features/admin/admin-module').then(m => m.AdminModule)
    }
];
