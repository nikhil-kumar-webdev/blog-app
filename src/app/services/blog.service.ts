import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  imageUrl: string;
  author: string;
  date: Date;
}

@Injectable({ providedIn: 'root' })


usersave (data) {
localStorage.getItem(data)
}
login (){
   API .THEN  ((resp)=>{
    nam
    usersave
   })
}
export class BlogService {
  private posts: BlogPost[] = [
    {
      id: 1,
      title: 'My First Blog Post',
      content: 'Welcome to my blog! This is the first post...',
      imageUrl: 'https://via.placeholder.com/800x300',
      author: 'John Doe',
      date: new Date('2025-05-16'),
    },
  ];

  private postsSubject = new BehaviorSubject<BlogPost[]>(this.posts);
  posts$ = this.postsSubject.asObservable();

  addPost(post: BlogPost) {
    post.id = this.posts.length + 1;
    this.posts.push(post);
    this.postsSubject.next(this.posts);
  }
}
