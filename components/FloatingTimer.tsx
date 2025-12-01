import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Clock } from 'lucide-react';

const FloatingTimer: React.FC = () => {
    const location = useLocation();
    // Don't show on the actual Pomodoro page
    if (location.pathname === '/pomodoro' || location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/') {
        return null;
    }

    return (
        <Link 
            to="/pomodoro"
            className="fixed bottom-6 right-6 bg-primary-600 hover:bg-primary-700 text-white rounded-full p-4 shadow-lg flex items-center justify-center transition-transform hover:scale-110 z-50 group"
        >
            <Clock size={24} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-medium whitespace-nowrap">
                Start Timer
            </span>
        </Link>
    );
};

export default FloatingTimer;