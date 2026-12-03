import { Program } from "./program";
import { Workout } from "./workout";
import { Exercise } from "./exercise";
import { User } from "../auth/models/user";

export interface Post {
    _id?: string,
    workoutId?: string,
    workout?: Workout,
    programId?: string,
    program?: Program,
    exerciseId?: string,
    exercise?: {
        reps?: number,
        weight?: number,
        name?: string,
        createdAt?: Date
    },
    setNumber?: number,
    user?: User,
    likes: string[]
}