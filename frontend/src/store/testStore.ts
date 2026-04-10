import { create } from 'zustand';
import type { Test, TestResult } from '../types';

interface TestState {
  test: Test | null;
  currentQuestionIndex: number;
  answers: any[];
  result: TestResult | null;
  setTest: (test: Test) => void;
  setAnswer: (index: number, answer: any) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  setResult: (result: TestResult) => void;
  reset: () => void;
}

export const useTestStore = create<TestState>((set) => ({
  test: null,
  currentQuestionIndex: 0,
  answers: [],
  result: null,
  setTest: (test) => set({ test, answers: new Array(test.questions.length).fill(null) }),
  setAnswer: (index, answer) =>
    set((state) => {
      const newAnswers = [...state.answers];
      newAnswers[index] = answer;
      return { answers: newAnswers };
    }),
  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.min(
        state.currentQuestionIndex + 1,
        (state.test?.questions.length || 1) - 1
      ),
    })),
  previousQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
    })),
  setResult: (result) => set({ result }),
  reset: () => set({ test: null, currentQuestionIndex: 0, answers: [], result: null }),
}));
