import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { Error } from '../../../common/error/error';
import { PageTitle } from '../../../common/components/page-title/page-title';
import { Router } from '@angular/router';
import { WorkoutService } from '../../services/workout-service';
import { ApiResponse } from '../../../core/models/api-response';
import { Workout } from '../../models/workout';
import { getExercisesAsString } from '../../utils/utils';
import { TableColumn } from '../../../common/models/table-column';
import { Table } from '../../../common/components/table/table';
import { SectionHeader } from '../../../common/components/section-header/section-header';
import { Exercise } from '../../models/exercise';
import { Tabs } from '../../../common/components/tabs/tabs';
import { TabItem } from '../../../common/models/tab-item';
import { FeedItem } from '../../models/feedItem';
import { MatIcon } from '@angular/material/icon';


@Component({
  imports: [SectionHeader, Table, Tabs, MatIcon],
  selector: 'app-feed',
  styleUrl: './feed.css',
  templateUrl: './feed.html',
})
export class Feed implements OnInit {
  private workoutService = inject(WorkoutService);
  private changeDetectorRef = inject(ChangeDetectorRef);
  private router = inject(Router);
  errors: string[] = [];
  feed: FeedItem[] = [];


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

  tabItems(workout: Workout): TabItem[] {
    return workout.exercises.map((ex) => {
      return ({
        id: ex._id || 0,
        label: ex.name
      })
    })
  }

  activeTab(workout: Workout): TabItem {
    return this.tabItems(workout)[0];
  }

  setActiveTab(feedItem: FeedItem, activeTab: TabItem) {
    console.log(activeTab)
    console.log(feedItem)
    feedItem.activeTab = feedItem.workout.exercises.findIndex(e =>  e._id === activeTab.id )
    console.log(feedItem.activeTab)
  }


  activeExerciseId(feedItem: FeedItem): number | string | undefined {
    return feedItem.workout.exercises[feedItem.activeTab || 0]._id;
  }

  ngOnInit(): void {
    this.loadFeed();
  }

  loadFeed(): void {
    this.workoutService.getWorkoutFeed().subscribe({
      next: (response: ApiResponse<any>) => {
        this.feed.push(
          ...(
            response.data.map((w: any) => (
              {
                workout: w as Workout,
                username: w.userId.username,
                likes: 0,
                activeTab: 0
              }
            ))
          )
        );
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        this.errors = [err.error.message]
        this.changeDetectorRef.detectChanges();
        console.error('Could not load data from Express server:', err);
      }
    })
  }

  getActiveExercise(workout: Workout): Exercise {
    const exercise = workout.exercises.find(e => e._id === this.activeTab(workout).id);
    return exercise || workout.exercises[0];
  }

  convertExercisesToString(exercises: Exercise[]): string[] {
    return getExercisesAsString(exercises);
  }

  incrementLike(feedItem: FeedItem){
    feedItem.likes++;
  }
}
