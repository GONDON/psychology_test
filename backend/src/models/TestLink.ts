import mongoose, { Schema, Document } from 'mongoose';

export interface ITestLink extends Document {
  linkCode: string;
  testId: mongoose.Types.ObjectId;
  maxUses: number;
  usedCount: number;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TestLinkSchema = new Schema({
  linkCode: { type: String, required: true, unique: true, index: true },
  testId: { type: Schema.Types.ObjectId, ref: 'Test', required: true },
  maxUses: { type: Number, default: 1 },
  usedCount: { type: Number, default: 0 },
  expiresAt: { type: Date }
}, {
  timestamps: true
});

// 检查链接是否有效
TestLinkSchema.methods.isValid = function(): boolean {
  if (this.usedCount >= this.maxUses) {
    return false;
  }
  if (this.expiresAt && this.expiresAt < new Date()) {
    return false;
  }
  return true;
};

export default mongoose.model<ITestLink>('TestLink', TestLinkSchema);
