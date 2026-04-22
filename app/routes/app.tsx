import type { Route } from "./+types/app";
import useQuiz from "../features/quiz/UseQuiz";
import LoginView from "../components/LoginView";
import QuizView from "../components/QuizView";
import CategoryView from "../components/CategoryView";
import ResultView from "../components/ResultView";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "QuizUp" },
    { name: "description", content: "Selamat Datang di QuizUp" },
  ];
}

export default function App() {
  const { state, actions } = useQuiz();

  switch (state.status) {
    case 'login':
      return <LoginView onStart={actions.handleLogin} />;

    case 'loading_categories':
      return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-600 font-bold animate-pulse">Memuat Kategori...</p>
        </div>
      );

    case 'category' :
      return <CategoryView categories={state.categories} onSelect={actions.handleCategorySelect} userName={state.user}/>;

    case 'loading':
      return (
          <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-600 font-bold animate-pulse">Memuat Soal {state.selectedCategory?.name}...</p>
        </div>
      );

    case 'active':
      return <QuizView state={state} onAnswer={actions.submitAnswer} />;

    case 'finished':
      return <ResultView state={state} onReset={actions.reset} />;

    default:
      return null;
  }
}
