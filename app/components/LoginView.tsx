import { useState } from 'react';
import { LogIn } from 'lucide-react';

const LoginView = ({ onStart }: { onStart: (name: string) => void }) => {
  const [name, setName] = useState('');
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100 text-center">
        <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <LogIn className="text-white w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">QuizUp</h1>
        <p className="text-slate-500 mb-8">Masukan nama Anda untuk memulai kuis.</p>
        <form onSubmit={(e) => { e.preventDefault(); onStart(name); }} className="space-y-4">
          <input 
            type="text" 
            className="w-full text-slate-800 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-start text-md font-medium"
            placeholder="Hai, Siapa Namamu?"
            value={name}
            name="name"
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-100">
            Mulai Kuis Sekarang
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginView;