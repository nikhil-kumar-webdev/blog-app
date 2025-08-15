import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

interface Blog {
  id: number;
  title: string;
  content: string;
  author: string;
  imageUrl?: string;
  date: string;
}

@Component({
  selector: 'app-new-edit-blog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './new-edit-blog.component.html',
  styleUrls: ['./new-edit-blog.component.css'],
})
export class NewEditBlogComponent {
  title = '';
  content = '';
  author = '';
  imageUrl = '';
  isEdit = false;
  id: number | null = null;

  constructor(private router: Router, private route: ActivatedRoute) {
    this.author = localStorage.getItem('user') || 'Anonymous';
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.isEdit = true;
        this.id = +idParam;
        this.loadBlog(this.id);
      }
    });
  }

  loadBlog(id: number) {
    const stored = localStorage.getItem('blogs');
    if (!stored) return;

    const blogs: Blog[] = JSON.parse(stored);
    const blog = blogs.find((b) => b.id === id);
    if (blog) {
      this.title = blog.title;
      this.content = blog.content;
      this.author = blog.author;
      this.imageUrl = blog.imageUrl || '';
    }
  }

  save() {
    if (!this.title.trim() || !this.content.trim() || !this.author.trim()) return;

    const stored = localStorage.getItem('blogs');
    let blogs: Blog[] = stored ? JSON.parse(stored) : [];

    if (this.isEdit && this.id !== null) {
      const index = blogs.findIndex((b) => b.id === this.id);
      if (index !== -1) {
        blogs[index] = {
          id: this.id,
          title: this.title,
          content: this.content,
          author: this.author,
          imageUrl: this.imageUrl,
          date: new Date().toLocaleDateString(),
        };
      }
    } else {
      const newBlog: Blog = {
        id: Date.now(),
        title: this.title,
        content: this.content,
        author: this.author,
        imageUrl: this.imageUrl,
        date: new Date().toLocaleDateString(),
      };
      blogs.push(newBlog);
    }

    localStorage.setItem('blogs', JSON.stringify(blogs));
    this.router.navigate(['/blogs']);
  }
}
