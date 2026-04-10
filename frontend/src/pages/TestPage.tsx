import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTestStore } from '../store/testStore';
import { getTest, submitAnswers } from '../services/api';
import Question from '../components/Question';
import Progress from '../components/Progress';

export default function TestPage() {
  const { linkCode } = useParams<{ linkCode: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const {
    test,
    currentQuestionIndex,
    answers,
    setTest,
    setAnswer,
    nextQuestion,
    previousQuestion,
  } = useTestStore();

  useEffect(() => {
    const loadTest = async () => {
      if (!linkCode) return;
      
      try {
        setLoading(true);
        const testData = await getTest(linkCode);
        setTest(testData);
      } catch (err: any) {
        setError(err.response?.data?.error || '加载测试失败');
      } finally {
        setLoading(false);
      }
    };

    loadTest();
  }, [linkCode, setTest]);

  const handleAnswer = (answer: any) => {
    setAnswer(currentQuestionIndex, answer);
  };

  const handleNext = () => {
    if (currentQuestionIndex < (test?.questions.length || 0) - 1) {
      nextQuestion();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      previousQuestion();
    }
  };

  const handleSubmit = async () => {
    if (!linkCode || !test) return;

    // 检查是否所有问题都已回答
    const unanswered = answers.findIndex((a) => a === null || a === undefined);
    if (unanswered !== -1) {
      setError(`请回答第 ${unanswered + 1} 题`);
      return;
    }

    try {
      setSubmitting(true);
      await submitAnswers(linkCode, answers);
      navigate(`/result/${linkCode}`);
    } catch (err: any) {
      setError(err.response?.data?.error || '提交失败');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (error && !test) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  if (!test) return null;

  const currentQuestion = test.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === test.questions.length - 1;
  const currentAnswer = answers[currentQuestionIndex];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{test.title}</h1>
          <p className="text-gray-600">{test.description}</p>
        </div>

        <Progress current={currentQuestionIndex} total={test.questions.length} />

        <div className="my-8">
          <Question
            question={currentQuestion}
            answer={currentAnswer}
            onAnswer={handleAnswer}
          />
        </div>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            上一题
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={submitting || currentAnswer === null || currentAnswer === undefined}
              className="px-8 py-3 rounded-lg bg-purple-500 text-white font-medium hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {submitting ? '提交中...' : '提交答案'}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={currentAnswer === null || currentAnswer === undefined}
              className="px-6 py-3 rounded-lg bg-purple-500 text-white font-medium hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              下一题
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
