import { nanoid } from 'nanoid';
import TestLink from '../models/TestLink';
import mongoose from 'mongoose';

export interface CreateLinkOptions {
  testId: string;
  maxUses?: number;
  expiresInDays?: number;
}

export const createTestLink = async (options: CreateLinkOptions) => {
  const { testId, maxUses = 1, expiresInDays } = options;
  
  // 生成唯一链接码
  const linkCode = nanoid(10);
  
  // 计算过期时间
  let expiresAt: Date | undefined;
  if (expiresInDays) {
    expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);
  }
  
  const link = new TestLink({
    linkCode,
    testId: new mongoose.Types.ObjectId(testId),
    maxUses,
    usedCount: 0,
    expiresAt
  });
  
  await link.save();
  
  return link;
};

export const incrementLinkUsage = async (linkCode: string) => {
  await TestLink.findOneAndUpdate(
    { linkCode },
    { $inc: { usedCount: 1 } }
  );
};
