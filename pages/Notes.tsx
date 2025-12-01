import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Trash2, Plus, FileText, Sparkles } from 'lucide-react';
import { generateSummary } from '../services/geminiService';

const Notes: React.FC = () => {
  const { notes, addNote, deleteNote } = useData();
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim() && newContent.trim()) {
      addNote(newTitle, newContent);
      setNewTitle('');
      setNewContent('');
      setIsCreating(false);
    }
  };

  const handleAISummary = async (content: string) => {
    // This is where you'd trigger the AI call
    alert("Summarizing note... (Check console for mock details)");
    const summary = await generateSummary(content);
    console.log(summary);
    alert(summary);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Notes</h1>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
        >
          {isCreating ? 'Cancel' : <><Plus className="mr-2 h-4 w-4" /> New Note</>}
        </button>
      </div>

      {isCreating && (
        <div className="bg-white shadow rounded-lg p-6 mb-8 border border-primary-100">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                id="title"
                className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., History of Rome"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                id="content"
                rows={4}
                className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write your notes here..."
                required
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
              >
                Save Note
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <div key={note.id} className="bg-white rounded-lg shadow hover:shadow-lg transition duration-200 flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    <div className="p-2 bg-yellow-100 rounded-lg mr-3">
                        <FileText className="h-5 w-5 text-yellow-600" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 truncate w-32 md:w-40">{note.title}</h3>
                </div>
                <span className="text-xs text-gray-500">{new Date(note.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-600 text-sm whitespace-pre-wrap h-32 overflow-hidden relative">
                {note.content}
                <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-white to-transparent"></div>
              </p>
            </div>
            <div className="bg-gray-50 px-6 py-3 rounded-b-lg border-t border-gray-200 flex justify-between items-center">
                <button 
                  onClick={() => handleAISummary(note.content)}
                  className="text-xs text-purple-600 hover:text-purple-800 font-medium flex items-center"
                  title="Generate Summary with AI"
                >
                    <Sparkles className="w-3 h-3 mr-1" /> AI Summary
                </button>
              <button
                onClick={() => deleteNote(note.id)}
                className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50"
                title="Delete Note"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
        {notes.length === 0 && !isCreating && (
           <div className="col-span-full text-center py-12">
               <FileText className="mx-auto h-12 w-12 text-gray-400" />
               <h3 className="mt-2 text-sm font-medium text-gray-900">No notes</h3>
               <p className="mt-1 text-sm text-gray-500">Get started by creating a new note.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default Notes;