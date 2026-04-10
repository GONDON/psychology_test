import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getResult } from '../services/api';
import type { TestResult } from '../types';

export default function ResultPage() {
  const { linkCode } = useParams<{ linkCode: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState<TestResult | null>(null);

  useEffect(() => {
    const loadResult = async () => {
      if (!linkCode) return;

      try {
        setLoading(true);
        const data = await getResult(linkCode);
        setResult(data.result);
      } catch (err: any) {
        setError(err.response?.data?.error || '加载结果失败');
      } finally {
        setLoading(false);
      }
    };

    loadResult();
  }, [linkCode]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载结果中...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">测试完成！</h1>
          <p className="text-gray-600">以下是您的测试结果</p>
        </div>

        {result.type && (
          <div className="mb-6 p-6 bg-purple-50 rounded-lg">
            <h2 className="text-xl font-semibold text-purple-900 mb-2">您的类型</h2>
            <p className="text-2xl font-bold text-purple-600">{result.type}</p>
          </div>
        )}

        {result.score !== undefined && (
          <div className="mb-6 p-6 bg-blue-50 rounded-lg">
            <h2 className="text-xl font-semibold text-blue-900 mb-2">得分</h2>
            <p className="text-3xl font-bold text-blue-600">
              {typeof result.score === 'object'
                ? JSON.stringify(result.score, null, 2)
                : result.score}
            </p>
          </div>
        )}

        <div className="mb-6 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">结果分析</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {result.description}
          </p>
        </div>

        {result.details && (
          <div className="p-6 bg-gray-50 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">详细信息</h2>
            <pre className="text-sm text-gray-700 overflow-auto">
              {JSON.stringify(result.details, null, 2)}
            </pre>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            感谢您完成本次测试！
          </p>
        </div>
      </div>
    </div>
  );
}
