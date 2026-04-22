import { useMemo } from 'react';
import QuizService from '../features/quiz/QuizService';
import { Timer } from 'lucide-react';

const QuizView = ({ state, onAnswer }: { state: any, onAnswer: (answer: string) => void }) => {
  const { questions, currentIndex, timer, user, selectedCategory } = state;
  const currentQ = questions[currentIndex];
  
  const options = useMemo(() => {
    return [...currentQ.incorrect_answers, currentQ.correct_answer].sort();
  }, [currentIndex, currentQ]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-3">
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 font-bold text-blue-600">
              {user}
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 text-slate-600 font-medium">
              Soal {currentIndex + 1} / {questions.length}
            </div>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm border font-mono font-bold text-xl ${timer < 20 ? 'bg-red-50 text-red-600 animate-pulse border-red-200' : 'bg-white text-slate-700 border-slate-200'}`}>
            <Timer className="w-5 h-5" />
            {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
          </div>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-2 mb-8 overflow-hidden">
          <div 
            className="bg-blue-600 h-full transition-all duration-500"
            style={{ width: `${(currentIndex / questions.length) * 100}%` }}
          />
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-8 md:p-12 bg-slate-50/50 border-b border-slate-100">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2 block">
              {selectedCategory?.name}
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed">
              {QuizService.decodeText(currentQ.question)}
            </h2>
          </div>
          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((opt, i) => (
              <button 
                key={i}
                onClick={() => onAnswer(opt)}
                className="p-5 text-left rounded-2xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all font-medium text-slate-700 group flex items-center gap-4"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                {QuizService.decodeText(opt)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizView;