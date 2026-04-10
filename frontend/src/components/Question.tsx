import type { Question as QuestionType } from '../types';

interface QuestionProps {
  question: QuestionType;
  answer: any;
  onAnswer: (answer: any) => void;
}

export default function Question({ question, answer, onAnswer }: QuestionProps) {
  if (question.type === 'single') {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">{question.text}</h2>
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onAnswer(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                answer === index
                  ? 'border-purple-500 bg-purple-50 text-purple-900'
                  : 'border-gray-200 bg-white hover:border-purple-300 text-gray-700'
              }`}
            >
              <span className="font-medium">{String.fromCharCode(65 + index)}. </span>
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (question.type === 'scale') {
    const { min = 1, max = 5 } = question.scaleRange || {};
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">{question.text}</h2>
        <div className="flex justify-between items-center gap-2">
          {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((value) => (
            <button
              key={value}
              onClick={() => onAnswer(value)}
              className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                answer === value
                  ? 'border-purple-500 bg-purple-500 text-white'
                  : 'border-gray-200 bg-white hover:border-purple-300 text-gray-700'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>非常不同意</span>
          <span>非常同意</span>
        </div>
      </div>
    );
  }

  return null;
}
