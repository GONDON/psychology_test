import { ITest } from '../../models/Test';

export interface AlgorithmResult {
  score?: any;
  type?: string;
  description: string;
  details?: any;
}

// 算法工厂 - 根据测试类型选择对应的算法
export const executeAlgorithm = (test: ITest, answers: any[]): AlgorithmResult => {
  const { algorithm } = test;
  
  switch (algorithm.type) {
    case 'mbti':
      return executeMBTI(test, answers);
    case 'bigfive':
      return executeBigFive(test, answers);
    case 'custom':
      return executeCustom(test, answers);
    default:
      return executeCustom(test, answers);
  }
};

// MBTI 算法示例
const executeMBTI = (test: ITest, answers: any[]): AlgorithmResult => {
  const { scoringRules, resultMapping } = test.algorithm;
  
  // 计算各维度得分
  const dimensions: any = {
    E: 0, I: 0,  // 外向/内向
    S: 0, N: 0,  // 感觉/直觉
    T: 0, F: 0,  // 思考/情感
    J: 0, P: 0   // 判断/知觉
  };
  
  answers.forEach((answer, index) => {
    const rule = scoringRules[index];
    if (rule && rule[answer]) {
      const dimension = rule[answer];
      dimensions[dimension]++;
    }
  });
  
  // 确定类型
  const type = 
    (dimensions.E > dimensions.I ? 'E' : 'I') +
    (dimensions.S > dimensions.N ? 'S' : 'N') +
    (dimensions.T > dimensions.F ? 'T' : 'F') +
    (dimensions.J > dimensions.P ? 'J' : 'P');
  
  const description = resultMapping[type] || '未知类型';
  
  return {
    type,
    description,
    details: dimensions
  };
};

// 大五人格算法示例
const executeBigFive = (test: ITest, answers: any[]): AlgorithmResult => {
  const { scoringRules, resultMapping } = test.algorithm;
  
  const scores: any = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0
  };
  
  answers.forEach((answer, index) => {
    const rule = scoringRules[index];
    if (rule) {
      Object.keys(rule).forEach(dimension => {
        scores[dimension] += rule[dimension] * (answer || 0);
      });
    }
  });
  
  // 标准化分数
  Object.keys(scores).forEach(key => {
    scores[key] = Math.round((scores[key] / answers.length) * 100);
  });
  
  return {
    score: scores,
    description: generateBigFiveDescription(scores, resultMapping),
    details: scores
  };
};

// 通用自定义算法 - 根据 JSON 配置执行
const executeCustom = (test: ITest, answers: any[]): AlgorithmResult => {
  const { scoringRules, resultMapping } = test.algorithm;
  
  let totalScore = 0;
  const details: any = {};
  
  // 根据配置计算分数
  answers.forEach((answer, index) => {
    const rule = scoringRules[index];
    if (rule) {
      if (typeof rule === 'object') {
        // 复杂规则：{ "A": 1, "B": 2, "C": 3 }
        totalScore += rule[answer] || 0;
      } else {
        // 简单规则：直接加分
        totalScore += answer || 0;
      }
    }
  });
  
  details.totalScore = totalScore;
  
  // 根据分数映射结果
  let description = '未知结果';
  if (Array.isArray(resultMapping)) {
    // 区间映射：[{ min: 0, max: 10, desc: "低" }, ...]
    for (const range of resultMapping) {
      if (totalScore >= range.min && totalScore <= range.max) {
        description = range.description;
        break;
      }
    }
  } else if (typeof resultMapping === 'object') {
    // 直接映射：{ "10": "低", "20": "中", "30": "高" }
    description = resultMapping[totalScore] || resultMapping.default || '未知结果';
  }
  
  return {
    score: totalScore,
    description,
    details
  };
};

// 生成大五人格描述
const generateBigFiveDescription = (scores: any, mapping: any): string => {
  const traits = [];
  
  for (const [trait, score] of Object.entries(scores)) {
    const level = score > 70 ? 'high' : score > 30 ? 'medium' : 'low';
    if (mapping[trait] && mapping[trait][level]) {
      traits.push(mapping[trait][level]);
    }
  }
  
  return traits.join('；') || '测试完成';
};
