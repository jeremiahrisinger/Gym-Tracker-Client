import { Component, input } from '@angular/core';
import { Table } from '../../../common/components/table/table';
import { getExercisesAsString } from '../../utils/utils';
import { TableColumn } from '../../../common/models/table-column';
import { Program } from '../../models/program';

@Component({
  imports: [Table],
  selector: 'app-program-display',
  styleUrl: './program-display.css',
  templateUrl: './program-display.html',
})
export class ProgramDisplay {
  tableColumns: TableColumn[] = [
    { key: 'name', label: 'Day Name' },
    { key: 'exercises', label: 'Exercies', asList: true, transform: (value) => getExercisesAsString(value) }
  ];

    program = input.required<Program>();

}
