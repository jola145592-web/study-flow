import React, { useState, useEffect, useCallback } from 'react';
import { TimerState } from '../types';
import { useData } from '../contexts/DataContext';
import { Play, Pause, RotateCcw, Coffee, Zap } from 'lucide-react';

const Pomodoro: React.FC = () => {
  const { recordSession } = useData();
  
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [initialTime, setInitialTime] = useState(25 * 60);
  const [timerState, setTimerState] = useState<TimerState>(TimerState.IDLE);
  const [mode, setMode] = useState<'focus' | 'short' | 'long'>('focus');

  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (timerState === TimerState.RUNNING && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer finished
      if (mode === 'focus') {
          // Play sound or notification here
          recordSession(initialTime / 60);
          alert("Focus session complete! Take a break.");
      } else {
          alert("Break is over! Time to focus.");
      }
      setTimerState(TimerState.IDLE);
      resetTimer(mode);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState, timeLeft, mode, initialTime, recordSession]);

  const toggleTimer = () => {
    if (timerState === TimerState.RUNNING) {
      setTimerState(TimerState.PAUSED);
    } else {
      setTimerState(TimerState.RUNNING);
    }
  };

  const resetTimer = useCallback((newMode: 'focus' | 'short' | 'long') => {
    setTimerState(TimerState.IDLE);
    setMode(newMode);
    let time = 25 * 60;
    if (newMode === 'short') time = 5 * 60;
    if (newMode === 'long') time = 15 * 60;
    
    setInitialTime(time);
    setTimeLeft(time);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    return ((initialTime - timeLeft) / initialTime) * 100;
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header / Mode Selection */}
        <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-center space-x-4">
          <button
            onClick={() => resetTimer('focus')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              mode === 'focus' 
                ? 'bg-primary-100 text-primary-700' 
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            Focus
          </button>
          <button
            onClick={() => resetTimer('short')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              mode === 'short' 
                ? 'bg-green-100 text-green-700' 
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            Short Break
          </button>
          <button
            onClick={() => resetTimer('long')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              mode === 'long' 
                ? 'bg-blue-100 text-blue-700' 
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            Long Break
          </button>
        </div>

        {/* Timer Display */}
        <div className="p-12 text-center relative">
          {/* Circular Progress (Visual approximation) */}
          <div className="relative inline-block">
             <div className="text-8xl font-bold text-gray-800 tracking-tighter tabular-nums">
                {formatTime(timeLeft)}
            </div>
            <p className="mt-4 text-gray-500 font-medium uppercase tracking-wide">
                {timerState === TimerState.IDLE ? 'Ready to Start' : timerState === TimerState.RUNNING ? 'Focusing...' : 'Paused'}
            </p>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-8">
            <div 
                className={`h-2.5 rounded-full transition-all duration-1000 ${
                    mode === 'focus' ? 'bg-primary-600' : 'bg-green-500'
                }`} 
                style={{ width: `${getProgress()}%` }}
            ></div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-gray-50 px-8 py-6 flex justify-center space-x-6 border-t border-gray-100">
          <button
            onClick={toggleTimer}
            className={`flex items-center justify-center w-16 h-16 rounded-full shadow-lg transition transform hover:scale-105 focus:outline-none ${
                timerState === TimerState.RUNNING 
                ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            {timerState === TimerState.RUNNING ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          
          <button
            onClick={() => resetTimer(mode)}
            className="flex items-center justify-center w-16 h-16 rounded-full bg-white text-gray-500 shadow-md border border-gray-200 hover:bg-gray-50 hover:text-gray-700 transition focus:outline-none"
          >
            <RotateCcw size={24} />
          </button>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>Tip: Focus for 25 minutes, then take a 5-minute break.</p>
      </div>
    </div>
  );
};

export default Pomodoro;