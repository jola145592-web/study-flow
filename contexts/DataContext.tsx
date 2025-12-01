import React, { createContext, useContext, useState, useEffect } from 'react';
import { Note, Flashcard, StudyStats, PomodoroSession } from '../types';
import { saveToStorage, getFromStorage } from '../services/firebaseService';
import { useAuth } from './AuthContext';

interface DataContextType {
  notes: Note[];
  flashcards: Flashcard[];
  stats: StudyStats;
  addNote: (title: string, content: string) => void;
  deleteNote: (id: string) => void;
  addFlashcard: (front: string, back: string) => void;
  deleteFlashcard: (id: string) => void;
  recordSession: (minutes: number) => void;
  completeTask: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  const [notes, setNotes] = useState<Note[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [stats, setStats] = useState<StudyStats>({
    totalStudyTime: 0,
    sessionsCompleted: 0,
    tasksCompleted: 0
  });

  // Load data when user logs in
  useEffect(() => {
    if (user) {
      setNotes(getFromStorage<Note[]>('notes', []));
      setFlashcards(getFromStorage<Flashcard[]>('flashcards', []));
      setStats(getFromStorage<StudyStats>('stats', {
        totalStudyTime: 0,
        sessionsCompleted: 0,
        tasksCompleted: 0
      }));
    } else {
      setNotes([]);
      setFlashcards([]);
      setStats({ totalStudyTime: 0, sessionsCompleted: 0, tasksCompleted: 0 });
    }
  }, [user]);

  // Persist data whenever it changes
  useEffect(() => {
    if (user) {
      saveToStorage('notes', notes);
      saveToStorage('flashcards', flashcards);
      saveToStorage('stats', stats);
    }
  }, [notes, flashcards, stats, user]);

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const addFlashcard = (front: string, back: string) => {
    const newCard: Flashcard = {
      id: Date.now().toString(),
      front,
      back,
    };
    setFlashcards((prev) => [...prev, newCard]);
  };

  const deleteFlashcard = (id: string) => {
    setFlashcards((prev) => prev.filter((fc) => fc.id !== id));
  };

  const recordSession = (minutes: number) => {
    setStats((prev) => ({
      ...prev,
      sessionsCompleted: prev.sessionsCompleted + 1,
      totalStudyTime: prev.totalStudyTime + minutes
    }));
  };

  const completeTask = () => {
    setStats((prev) => ({
      ...prev,
      tasksCompleted: prev.tasksCompleted + 1
    }));
  };

  return (
    <DataContext.Provider value={{
      notes,
      flashcards,
      stats,
      addNote,
      deleteNote,
      addFlashcard,
      deleteFlashcard,
      recordSession,
      completeTask
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};