import { Request, Response, NextFunction } from 'express';

export const verifyApiKey = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: '缺少 API Key' });
  }
  
  if (apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(403).json({ error: 'API Key 无效' });
  }
  
  next();
};
