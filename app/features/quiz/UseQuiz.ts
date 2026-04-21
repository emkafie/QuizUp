import { useState, useEffect, useCallback } from 'react';
import QuizService from './QuizService';

export default function useQuiz() {
  const [user, setUser] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [timer, setTimer] = useState(120);
  const [status, setStatus] = useState('login');

  const finishQuiz = useCallback(() => {
    setStatus('finished');
    QuizService.clearState();
  }, []);

  const handleLogin = async (userName: string) => {
    setUser(userName);
    setStatus('loading_categories');
    try {
      const data = await QuizService.fetchCategories();
      setCategories(data);
      setStatus('category');
    } catch (err) {
      console.error(err);
      setStatus('login');
    }
  };

  const handleCategorySelect = async (category: any) => {
    setSelectedCategory(category);
    setStatus('loading');
    try {
      const data = await QuizService.fetchQuestions(category.id);
      setQuestions(data);
      setTimer(20);
      setStatus('active');
    } catch (err) {
      console.error(err);
      setStatus('category');
    }
  };

  const submitAnswer = (selectedOption: string) => {
    const currentQuestion = questions[currentIndex];
    const isCorrect = selectedOption === currentQuestion.correct_answer;

    const newAnswers = [...answers, {
      questionIndex: currentIndex,
      selected: selectedOption,
      isCorrect
    }];

    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishQuiz();
    }
  };

  useEffect(() => {
    const saved = QuizService.loadState();
    if (saved && saved.status === 'active') {
      setUser(saved.user);
      setSelectedCategory(saved.selectedCategory);
      setQuestions(saved.questions);
      setCurrentIndex(saved.currentIndex);
      setAnswers(saved.answers);
      setTimer(saved.timer);
      setStatus(saved.status);
    }
  }, []);

  useEffect(() => {
    if (status === 'active') {
      QuizService.saveState({ user, selectedCategory, questions, currentIndex, answers, timer, status });
    }
  }, [user, selectedCategory, questions, currentIndex, answers, timer, status]);

  useEffect(() => {
    let interval: any;
    if (status === 'active' && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0 && status === 'active') {
      finishQuiz();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status, timer, finishQuiz]);

  const reset = () => {
    QuizService.clearState();
    setStatus('login');
    setAnswers([]);
    setCurrentIndex(0);
  };

  return {
    state: { user, categories, questions, currentIndex, answers, timer, status, selectedCategory },
    actions: {handleLogin, handleCategorySelect, submitAnswer, reset }
  };
}