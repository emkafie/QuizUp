import { Award, RefreshCcw } from "lucide-react";

interface ResultViewProps {
  state: any;
  onReset: () => void;
}

const ResultView = ({ state, onReset }: ResultViewProps) => {
  const { user, answers, questions } = state;
  const correct = answers.filter((a: any) => a.isCorrect).length;
  const score = Math.round((correct / questions.length) * 100);
  const achieve = (score: number) => {
    if (score >= 80) return 'Luar Biasa';
    if (score >= 60) return 'Bagus';
    if (score >= 40) return 'Cukup';
    return 'Perlu Belajar Lagi';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl p-10 border border-slate-100 text-center">
        <Award className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">{achieve(score)}, {user}!</h2>
        <p className="text-slate-500 mb-8">Anda telah menyelesaikan semua tantangan.</p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-green-50 rounded-2xl">
            <div className="text-2xl font-bold text-green-600">{correct}</div>
            <div className="text-xs font-bold text-green-700 uppercase tracking-tighter">Benar</div>
          </div>
          <div className="p-4 bg-red-50 rounded-2xl">
            <div className="text-2xl font-bold text-red-600">{answers.length - correct}</div>
            <div className="text-xs font-bold text-red-700 uppercase tracking-tighter">Salah</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-2xl">
            <div className="text-2xl font-bold text-blue-600">{questions.length}</div>
            <div className="text-xs font-bold text-blue-700 uppercase tracking-tighter">Total</div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-slate-600">Skor Kompetensi</span>
            <span className="text-3xl font-black text-blue-600">{score}%</span>
          </div>
          <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${score}%` }} />
          </div>
        </div>

        <button 
          onClick={onReset}
          className="w-full flex items-center justify-center gap-3 bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-2xl transition-all shadow-xl"
        >
          <RefreshCcw className="w-5 h-5" />
          Mulai Kuis Baru
        </button>
      </div>
    </div>
  );
};

export default ResultView;