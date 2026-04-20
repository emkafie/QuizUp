import { useState, useEffect, useCallback } from 'react';
import QuizService from './QuizService';

export default function useQuiz() {
  const [user, setUser] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [timer, setTimer] = useState(120);
  const [status, setStatus] = useState('login');

  const finishQuiz = useCallback(() => {
    setStatus('finished');
    QuizService.clearState();
  }, []);

  const startNewQuiz = async (userName: any) => {
    setUser(userName);
    setStatus('loading');
    try {
      const data = await QuizService.fetchQuestions();
      setQuestions(data);
      setTimer(120);
      setStatus('active');
    } catch {
      setStatus('login');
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
      setQuestions(saved.questions);
      setCurrentIndex(saved.currentIndex);
      setAnswers(saved.answers);
      setTimer(saved.timer);
      setStatus(saved.status);
    }
  }, []);

  useEffect(() => {
    if (status === 'active') {
      QuizService.saveState({ user, questions, currentIndex, answers, timer, status });
    }
  }, [user, questions, currentIndex, answers, timer, status]);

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
    state: { user, questions, currentIndex, answers, timer, status },
    actions: { startNewQuiz, submitAnswer, reset }
  };
}