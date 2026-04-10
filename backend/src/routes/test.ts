import express from 'express';
import Test from '../models/Test';
import TestResult from '../models/TestResult';
import { validateLink } from '../middleware/linkValidator';
import { executeAlgorithm } from '../services/algorithms';
import { incrementLinkUsage } from '../services/linkService';

const router = express.Router();

// 获取测试内容（需要验证链接）
router.get('/link/:linkCode/test', validateLink, async (req, res) => {
  try {
    const testLink = (req as any).testLink;
    
    const test = await Test.findById(testLink.testId);
    
    if (!test) {
      return res.status(404).json({ error: '测试不存在' });
    }
    
    // 只返回必要的信息，不返回算法细节
    res.json({
      title: test.title,
      description: test.description,
      questions: test.questions
    });
  } catch (err) {
    console.error('获取测试失败:', err);
    res.status(500).json({ error: '获取测试失败' });
  }
});

// 提交答案并获取结果
router.post('/link/:linkCode/submit', validateLink, async (req, res) => {
  try {
    const { linkCode } = req.params;
    const { answers } = req.body;
    const testLink = (req as any).testLink;
    
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ error: '答案格式错误' });
    }
    
    const test = await Test.findById(testLink.testId);
    
    if (!test) {
      return res.status(404).json({ error: '测试不存在' });
    }
    
    // 验证答案数量
    if (answers.length !== test.questions.length) {
      return res.status(400).json({ error: '答案数量不匹配' });
    }
    
    // 执行算法计算结果
    const result = executeAlgorithm(test, answers);
    
    // 保存结果
    const testResult = new TestResult({
      linkCode,
      testId: test._id,
      answers,
      result
    });
    
    await testResult.save();
    
    // 增加链接使用次数
    await incrementLinkUsage(linkCode);
    
    res.json({
      resultId: testResult._id,
      result
    });
  } catch (err) {
    console.error('提交答案失败:', err);
    res.status(500).json({ error: '提交答案失败' });
  }
});

// 查看已完成的结果
router.get('/link/:linkCode/result', async (req, res) => {
  try {
    const { linkCode } = req.params;
    
    const result = await TestResult.findOne({ linkCode }).sort({ completedAt: -1 });
    
    if (!result) {
      return res.status(404).json({ error: '未找到测试结果' });
    }
    
    res.json({
      result: result.result,
      completedAt: result.completedAt
    });
  } catch (err) {
    res.status(500).json({ error: '获取结果失败' });
  }
});

export default router;
