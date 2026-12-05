import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiResponse } from '../../../core/models/api-response';
import { TableColumn } from '../../../common/models/table-column';
import { SectionHeader } from '../../../common/components/section-header/section-header';
import { Post } from '../../models/post';
import { MatIcon } from '@angular/material/icon';
import { WorkoutDisplay } from '../../components/workout-display/workout-display';
import { PostService } from '../../services/post-service';
import { AuthService } from '../../auth/services/auth-service';
import { ProgramDisplay } from '../../components/program-display/program-display';


@Component({
  imports: [MatIcon, WorkoutDisplay, ProgramDisplay, SectionHeader],
  selector: 'app-feed',
  styleUrl: './feed.css',
  templateUrl: './feed.html',
})
export class Feed implements OnInit {
  private postService = inject(PostService);
  private authService = inject(AuthService);
  private changeDetectorRef = inject(ChangeDetectorRef);
  private router = inject(Router);
  errors: string[] = [];
  feed: Post[] = [];


  tableColumns: TableColumn[] = [
    { key: 'setNumber', label: 'Set' },
    {
      key: 'actual',
      label: 'Reps',
      help: 'The number of whole reps completed in this set.',
      transform: (value) => value.reps || 0
    },
    {
      key: 'actual',
      label: 'Weight',
      transform: (value) => `${value.weight || 0} lbs`
    },
    {
      key: 'actual',
      label: 'RPE',
      help: 'Rate of Perceived Exertion (Rating of Perceived Effort) is a subjective scale (1-10) used to measure how hard your body works during physical activity, exercise, or training.',
      transform: (value) => value.rpe || 1
    },
    {
      key: 'actual',
      label: 'Pauses',
      help: 'Pause is the number of seconds you staticly hold the exercise at the top, middle, or bottom of the rep. Top | Middle | Bottom',
      transform: (value) => `${value.pauseTop || 0}" | ${value.pauseMiddle || 0}" | ${value.pauseBottom || 0}"`
    },
    {
      key: 'actual',
      label: 'Tempo',
      help: 'Eccentric tempo is the number of seconds spent lowering or resisting a weight as a muscle lengthens, while concentric tempo is the number of seconds spent lifting or pushing a weight as a muscle shortens. Ecentric | Concentric',
      transform: (value) => `${value.ecentricTempo || 0}" | ${value.concentricTempo || 0}"`
    },
  ];

  ngOnInit(): void {
    this.loadFeed();
  }

  loadFeed(): void {
    this.postService.getFeed().subscribe({
      next: (response: ApiResponse<Post[]>) => {
        if (response.data) {
          this.feed = response.data;
          console.log(this.feed)
          this.changeDetectorRef.detectChanges();
        }
      },
      error: (err) => {
        this.errors = [err.error.message]
        this.changeDetectorRef.detectChanges();
        console.error('Could not load data from Express server:', err);
      }
    })
  }

  incrementLike(feedItem: Post) {
    let temp = { 
      _id: feedItem._id,
      exercise: feedItem.exercise,
      workoutId: feedItem.workoutId,
      programId: feedItem.programId,
      likes: feedItem.likes,
      user: feedItem.user
     } as Post;
    this.postService.likePost(temp).subscribe({
      next: (response: ApiResponse<Post>) => {
        if (response.data) {
          feedItem = response.data;
          this.loadFeed();
          this.changeDetectorRef.detectChanges();
        }
      },
      error: (err) => {
        this.errors = [err.error.message]
        this.changeDetectorRef.detectChanges();
        console.error('Could not load data from Express server:', err);
      }

    });
  }

  timeAgo(isoDate: Date | null | undefined): string {
    if(isoDate === undefined || isoDate === null) {
      return '';
    }

    const seconds = Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}
