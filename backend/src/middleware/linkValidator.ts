import { Request, Response, NextFunction } from 'express';
import TestLink from '../models/TestLink';

export const validateLink = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { linkCode } = req.params;
    
    const link = await TestLink.findOne({ linkCode });
    
    if (!link) {
      return res.status(404).json({ error: '链接不存在' });
    }
    
    if (!(link as any).isValid()) {
      return res.status(403).json({ error: '链接已失效或已达到使用次数上限' });
    }
    
    // 将链接信息附加到请求对象
    (req as any).testLink = link;
    next();
  } catch (error) {
    res.status(500).json({ error: '验证链接时出错' });
  }
};
