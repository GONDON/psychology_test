export interface Question {
  id: number;
  text: string;
  type: 'single' | 'multiple' | 'scale';
  options: string[];
  scaleRange?: { min: number; max: number };
}

export interface Test {
  title: string;
  description: string;
  questions: Question[];
}

export interface TestResult {
  score?: any;
  type?: string;
  description: string;
  details?: any;
}

export interface SubmitResponse {
  resultId: string;
  result: TestResult;
}
