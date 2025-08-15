import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BlogService, BlogPost } from '../services/blog.service';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './new-blog.component.html',
  styleUrls: ['./new-blog.component.css'],
})
export class NewBlogComponent {
  title = '';
  content = '';
  imageUrl = '';

  constructor(private blogService: BlogService, private userService: UserService, private router: Router) {}

  addBlog() {
    if (!this.userService.isLoggedIn) {
      alert('Please login first.');
      this.router.navigate(['/']);
      return;
    }

    if (this.title && this.content) {
      const newPost: BlogPost = {
        id: 0,
        title: this.title,
        content: this.content,
        imageUrl: this.imageUrl || 'https://via.placeholder.com/800x300',
        author: this.userService.username || 'Anonymous',
        date: new Date(),
      };
      this.blogService.addPost(newPost);
      this.router.navigate(['/blog']);
    }
  }
}
