import { Exercise } from "../models/exercise";

export function getExercisesAsString(exercises: Exercise[]): string[] {
    var ret: string[] = [];
    var str = '';
    exercises.forEach(e => {
      var reps = e.sets.map(s => (s.target?.reps! | s.actual?.reps!)).sort((a, b) => a - b);
      var weights = e.sets.map(s => (s.target?.weight! | s.actual?.weight!)).sort((a, b) => a - b);
      var weightStr = rangeToString(weights[0], weights[weights.length - 1]);

      str = `${e.name}`;
      if (e.sets.length !== 0) {
        str += ` - ${e.sets.length} x `
          + rangeToString(reps[0], reps[reps.length - 1]);
      }

      if (weightStr !== '0') {
        str += ` @ `
          + weightStr
          + `lbs`;
      }
      ret.push(str);
    });

    return ret;
  }

  export function rangeToString(num: number, num2: number): string {
    if (num === num2) {
      return `${num | 0}`
    } else {
      return `${num | 0} - ${num2 | 0}`
    }
  }