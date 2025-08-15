import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

interface Blog {
  id: number;
  title: string;
  content: string;
  author: string;
  imageUrl?: string;
  date: string;
}

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.css'],
})
export class BlogListComponent {
  blogs: Blog[] = [];

  constructor(private router: Router) {
    this.loadBlogs();
  }

  loadBlogs() {
    const stored = localStorage.getItem('blogs');
    this.blogs = stored ? JSON.parse(stored) : [];
  }

  deleteBlog(id: number) {
    if (confirm('Are you sure you want to delete this blog?')) {
      this.blogs = this.blogs.filter((b) => b.id !== id);
      localStorage.setItem('blogs', JSON.stringify(this.blogs));
    }
  }

  editBlog(id: number) {
    this.router.navigate(['/blogs/edit', id]);
  }
}
