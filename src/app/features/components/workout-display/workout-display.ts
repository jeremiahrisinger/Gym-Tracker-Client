import { Component, computed, input, Signal } from '@angular/core';
import { TabItem } from '../../../common/models/tab-item';
import { TableColumn } from '../../../common/models/table-column';
import { Post } from '../../models/post';
import { Workout } from '../../models/workout';
import { Tabs } from '../../../common/components/tabs/tabs';
import { Table } from '../../../common/components/table/table';

@Component({
  imports: [Tabs, Table],
  selector: 'app-workout-display',
  styleUrl: './workout-display.css',
  templateUrl: './workout-display.html',
})
export class WorkoutDisplay {

  workout = input.required<Workout>();
  activeIndex: number = 0;
  tabItems = computed(() =>
    this.workout().exercises.map((ex) => {
      return ({
        id: ex._id || 0,
        label: ex.name
      })
    })
  )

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



  setActiveTab(activeTab: TabItem) {
    console.log(activeTab)
    this.activeIndex = this.workout().exercises.findIndex(e => e._id === activeTab.id)
  }

  activeExerciseId(): number | string | undefined {
    return this.workout().exercises[this.activeIndex || 0]._id;
  }
}
