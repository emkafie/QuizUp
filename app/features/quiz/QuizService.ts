const APP_ID = 'quizup-app-v1';

const QuizService = {
  decodeText: (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  },

  fetchCategories: async () => {
    const response = await fetch('https://opentdb.com/api_category.php');
    const data = await response.json();
    return data.trivia_categories;
  },

  fetchQuestions: async (categoryId: string) => {
    const response = await fetch(`https://opentdb.com/api.php?amount=10&category=${categoryId}&type=multiple`);
    if (!response.ok) throw new Error('Gagal mengambil data kuis');
    const data = await response.json();
    return data.results || [];
  },

  saveState: (state: any) => {
    localStorage.setItem(`${APP_ID}_progress`, JSON.stringify(state));
  },

  loadState: () => {
    const saved = localStorage.getItem(`${APP_ID}_progress`);
    return saved ? JSON.parse(saved) : null;
  },

  clearState: () => {
    localStorage.removeItem(`${APP_ID}_progress`);
  }
};

export default QuizService;