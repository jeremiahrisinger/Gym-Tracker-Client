import { Component, input } from '@angular/core';
import { Exercise } from '../../models/exercise';
import { Table } from '../../../common/components/table/table';
import { TableColumn } from '../../../common/models/table-column';

@Component({
  imports: [Table],
  selector: 'app-exercise-display',
  styleUrl: './exercise-display.css',
  templateUrl: './exercise-display.html',
})
export class ExerciseDisplay {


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

  exercise = input.required<Exercise>();
  setNumber = input<number>();

  getSets() {
    if (this.setNumber()) {
      return this.exercise().sets.filter((s) => s.setNumber === this.setNumber());
    }

    return this.exercise().sets;
  }
}
