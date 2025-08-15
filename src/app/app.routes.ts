import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { BlogListComponent } from './blog-list/blog-list.component';
import { NewEditBlogComponent } from './new-edit-blog/new-edit-blog.component';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'blogs', component: BlogListComponent },
  { path: 'blogs/new', component: NewEditBlogComponent },
  { path: 'blogs/edit/:id', component: NewEditBlogComponent },
  { path: 'profile', component: ProfileComponent },
  { path: '**', redirectTo: '' },
];
