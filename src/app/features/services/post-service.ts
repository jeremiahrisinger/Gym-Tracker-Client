import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { BASE_URL } from '../../common/constants';
import { ApiResponse } from '../../core/models/api-response';
import { Post } from '../models/post';
import { Workout } from '../models/workout';

@Service()
export class PostService {

  private http = inject(HttpClient);
  private apiUrl = BASE_URL + '/posts';


  getPosts(): Observable<ApiResponse<Post[]>> {
    return this.http.get<ApiResponse<Post[]>>(this.apiUrl);
  }

  createPost(newPost: Post): Observable<ApiResponse<Post>> {
    return this.http.post<ApiResponse<Post>>(this.apiUrl, newPost);
  }

  getFeed(): Observable<ApiResponse<Post[]>> {
    return this.http.get<ApiResponse<Post[]>>(`${this.apiUrl}/feed`);
  }

  updatePost(post: Post): Observable<ApiResponse<Post>> {
    if (!post._id) {
      console.error("post has no _id");
      console.log(post);
    }

    return this.http.patch<ApiResponse<Post>>(`${this.apiUrl}/${post._id}`, post);
  }
  likePost(post: Post): Observable<ApiResponse<Post>> {
    if (!post._id) {
      console.error("post has no _id");
      console.log(post);
    }

    return this.http.patch<ApiResponse<Post>>(`${this.apiUrl}/${post._id}/like`, post);
  }

  deletePost(post: Post): Observable<ApiResponse<Post>> {
    if (!post._id) {
      console.error("post has no _id");
      console.log(post);
    }

    return this.http.delete<ApiResponse<Post>>(`${this.apiUrl}/${post._id}`);
  }

}
