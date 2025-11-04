import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

export interface Post {
  id: number;
  title: string;
  body: string;
}
@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private baseURL = 'https://jsonplaceholder.typicode.com/posts';

  posts = signal<Post[]>([]); // Inicia vacío

  constructor(private http: HttpClient) {
    this.getPosts().subscribe((posts) => this.posts.set(posts));
  }

  getPosts() {
    return this.http.get<Post[]>(this.baseURL).pipe(map(posts => posts.slice(0, 10)));
  }
}

