import axios from 'axios';
import type { Test, SubmitResponse, TestResult } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTest = async (linkCode: string): Promise<Test> => {
  const response = await api.get(`/link/${linkCode}/test`);
  return response.data;
};

export const submitAnswers = async (
  linkCode: string,
  answers: any[]
): Promise<SubmitResponse> => {
  const response = await api.post(`/link/${linkCode}/submit`, { answers });
  return response.data;
};

export const getResult = async (linkCode: string): Promise<{ result: TestResult; completedAt: string }> => {
  const response = await api.get(`/link/${linkCode}/result`);
  return response.data;
};
