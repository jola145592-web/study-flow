export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  lastReview?: number;
}

export interface PomodoroSession {
  id: string;
  duration: number; // in minutes
  completedAt: number;
  type: 'focus' | 'short-break' | 'long-break';
}

export interface StudyStats {
  totalStudyTime: number; // in minutes
  sessionsCompleted: number;
  tasksCompleted: number;
}

export enum TimerState {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED'
}