import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogService, BlogPost } from '../services/blog.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
    encapsulation: ViewEncapsulation.None 
})
export class BlogComponent implements OnInit {
  posts$: Observable<BlogPost[]>;


  // post   if title already exist then show alert else add 
  // get
  // delete,
  // edit

  constructor(private blogService: BlogService) {
    this.posts$ = this.blogService.posts$;
  }

  ngOnInit() {}
}
