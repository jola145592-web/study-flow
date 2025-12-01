import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Trash2, Plus, RotateCw, Check, X as XIcon, ArrowRight, ArrowLeft } from 'lucide-react';

const Flashcards: React.FC = () => {
  const { flashcards, addFlashcard, deleteFlashcard } = useData();
  const [mode, setMode] = useState<'list' | 'study'>('list');
  const [isCreating, setIsCreating] = useState(false);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  // Study Mode State
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (front.trim() && back.trim()) {
      addFlashcard(front, back);
      setFront('');
      setBack('');
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % flashcards.length);
  };
  
  const prevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  }

  if (mode === 'study' && flashcards.length > 0) {
    const currentCard = flashcards[currentCardIndex];
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 h-screen-minus-nav flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <button onClick={() => setMode('list')} className="text-gray-600 hover:text-gray-900 flex items-center">
                <ArrowLeft className="mr-1 h-4 w-4" /> Back to List
            </button>
            <span className="text-gray-500 font-medium">
                {currentCardIndex + 1} / {flashcards.length}
            </span>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center perspective-1000">
           <div 
             className="relative w-full aspect-[3/2] cursor-pointer group"
             onClick={() => setIsFlipped(!isFlipped)}
           >
               {/* Card Container */}
               <div className={`w-full h-full transition-all duration-500 preserve-3d absolute ${isFlipped ? 'rotate-y-180' : ''}`} style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
                   
                   {/* Front */}
                   <div className="absolute w-full h-full bg-white rounded-2xl shadow-xl flex items-center justify-center p-8 backface-hidden border-2 border-primary-50">
                       <h3 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">{currentCard.front}</h3>
                       <div className="absolute bottom-4 text-xs text-gray-400 uppercase tracking-widest">Tap to flip</div>
                   </div>

                   {/* Back */}
                   <div className="absolute w-full h-full bg-primary-600 rounded-2xl shadow-xl flex items-center justify-center p-8 backface-hidden" style={{ transform: 'rotateY(180deg)' }}>
                       <h3 className="text-2xl md:text-3xl font-medium text-white text-center">{currentCard.back}</h3>
                   </div>
               </div>
           </div>
        </div>

        <div className="mt-8 flex justify-center items-center space-x-6">
            <button onClick={prevCard} className="p-4 rounded-full bg-white shadow hover:bg-gray-50 text-gray-600">
                <ArrowLeft />
            </button>
            <button onClick={() => setIsFlipped(!isFlipped)} className="px-6 py-3 bg-primary-100 text-primary-700 rounded-full font-medium hover:bg-primary-200">
                Flip Card
            </button>
             <button onClick={nextCard} className="p-4 rounded-full bg-white shadow hover:bg-gray-50 text-gray-600">
                <ArrowRight />
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Flashcards</h1>
        <div className="flex space-x-3">
             {flashcards.length > 0 && (
                <button
                    onClick={() => setMode('study')}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                    <RotateCw className="mr-2 h-4 w-4" /> Study Mode
                </button>
            )}
            <button
            onClick={() => setIsCreating(!isCreating)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
            >
             {isCreating ? 'Cancel' : <><Plus className="mr-2 h-4 w-4" /> New Card</>}
            </button>
        </div>
      </div>

      {isCreating && (
        <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Front (Question)</label>
              <textarea
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 p-2 border"
                rows={3}
                value={front}
                onChange={(e) => setFront(e.target.value)}
                placeholder="e.g., What is mitochondria?"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Back (Answer)</label>
              <textarea
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 p-2 border"
                rows={3}
                value={back}
                onChange={(e) => setBack(e.target.value)}
                placeholder="e.g., Powerhouse of the cell"
                required
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 bg-primary-600 text-white rounded-md text-sm font-medium hover:bg-primary-700"
              >
                Add Card
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {flashcards.map((card) => (
          <div key={card.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center group">
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="font-medium text-gray-900">{card.front}</div>
                <div className="text-gray-600 border-t md:border-t-0 md:border-l border-gray-100 pt-2 md:pt-0 md:pl-4">{card.back}</div>
            </div>
            <button
              onClick={() => deleteFlashcard(card.id)}
              className="ml-4 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
         {flashcards.length === 0 && !isCreating && (
           <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
               No flashcards created yet.
           </div>
        )}
      </div>
    </div>
  );
};

export default Flashcards;