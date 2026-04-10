import express from 'express';
import Joi from 'joi';
import Test from '../models/Test';
import { verifyApiKey } from '../middleware/auth';
import { createTestLink } from '../services/linkService';

const router = express.Router();

// 验证测试数据的 Schema
const testSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  questions: Joi.array().items(
    Joi.object({
      id: Joi.number().required(),
      text: Joi.string().required(),
      type: Joi.string().valid('single', 'multiple', 'scale').required(),
      options: Joi.array().items(Joi.string()),
      scaleRange: Joi.object({
        min: Joi.number(),
        max: Joi.number()
      })
    })
  ).required(),
  algorithm: Joi.object({
    type: Joi.string().required(),
    scoringRules: Joi.any().required(),
    resultMapping: Joi.any().required()
  }).required(),
  status: Joi.string().valid('active', 'draft').default('active')
});

// OpenClaw 推送测试数据
router.post('/tests', verifyApiKey, async (req, res) => {
  try {
    const { error, value } = testSchema.validate(req.body);
    
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    
    const test = new Test(value);
    await test.save();
    
    res.status(201).json({
      message: '测试创建成功',
      testId: test._id
    });
  } catch (err) {
    console.error('创建测试失败:', err);
    res.status(500).json({ error: '创建测试失败' });
  }
});

// 获取所有测试列表
router.get('/tests', verifyApiKey, async (req, res) => {
  try {
    const tests = await Test.find().select('title description status createdAt');
    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: '获取测试列表失败' });
  }
});

// 生成测试链接
router.post('/links', verifyApiKey, async (req, res) => {
  try {
    const { testId, maxUses, expiresInDays } = req.body;
    
    if (!testId) {
      return res.status(400).json({ error: '缺少 testId' });
    }
    
    const link = await createTestLink({
      testId,
      maxUses: maxUses || 1,
      expiresInDays
    });
    
    res.status(201).json({
      linkCode: link.linkCode,
      url: `${process.env.FRONTEND_URL}/test/${link.linkCode}`,
      maxUses: link.maxUses,
      expiresAt: link.expiresAt
    });
  } catch (err) {
    console.error('生成链接失败:', err);
    res.status(500).json({ error: '生成链接失败' });
  }
});

export default router;
