import { Workout } from "./workout";

export interface FeedItem {
    workout: Workout,
    username: string,
    likes: number,
    activeTab: number
}