import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Clock, BookOpen, Layers, CheckCircle, ArrowRight, Plus } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { stats, notes, flashcards } = useData();

  // Helper to get formatted date
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Welcome back, {user?.name.split(' ')[0]}!
          </h2>
          <p className="mt-1 text-sm text-gray-500">{today}</p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
           {/* Quick Actions */}
           <Link to="/pomodoro" className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700">
             <Clock className="mr-2 h-4 w-4" /> Start Focus
           </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                <Clock className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Time Focused</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{stats.totalStudyTime} mins</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Sessions Completed</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{stats.sessionsCompleted}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                <Layers className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Flashcards</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{flashcards.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Notes */}
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Notes</h3>
                <Link to="/notes" className="text-sm text-primary-600 hover:text-primary-800">View all</Link>
            </div>
            <ul className="divide-y divide-gray-200">
                {notes.slice(0, 3).map((note) => (
                    <li key={note.id} className="px-4 py-4 hover:bg-gray-50">
                        <div className="flex justify-between">
                             <p className="text-sm font-medium text-gray-900 truncate">{note.title}</p>
                             <p className="text-xs text-gray-500">{new Date(note.createdAt).toLocaleDateString()}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500 truncate">{note.content}</p>
                    </li>
                ))}
                {notes.length === 0 && (
                    <li className="px-4 py-8 text-center text-gray-500">
                        No notes yet. <Link to="/notes" className="text-primary-600">Create one!</Link>
                    </li>
                )}
            </ul>
             <div className="bg-gray-50 px-4 py-4 sm:px-6 rounded-b-lg">
                <Link to="/notes" className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                     <Plus className="h-4 w-4 mr-2" /> Create New Note
                </Link>
             </div>
        </div>

        {/* Quick Actions / Getting Started */}
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Get to Work</h3>
            </div>
            <div className="p-6 grid grid-cols-1 gap-4">
                <Link to="/pomodoro" className="relative group block rounded-lg border border-gray-300 px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500">
                    <div className="flex-shrink-0">
                         <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                            <Clock className="h-6 w-6 text-red-600" />
                         </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <span className="absolute inset-0" aria-hidden="true"></span>
                        <p className="text-sm font-medium text-gray-900">Start Pomodoro Session</p>
                        <p className="text-sm text-gray-500">25 minutes of focus</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                </Link>

                 <Link to="/flashcards" className="relative group block rounded-lg border border-gray-300 px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500">
                    <div className="flex-shrink-0">
                         <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <Layers className="h-6 w-6 text-purple-600" />
                         </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <span className="absolute inset-0" aria-hidden="true"></span>
                        <p className="text-sm font-medium text-gray-900">Review Flashcards</p>
                        <p className="text-sm text-gray-500">Test your knowledge</p>
                    </div>
                     <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;