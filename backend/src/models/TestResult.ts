import mongoose, { Schema, Document } from 'mongoose';

export interface ITestResult extends Document {
  linkCode: string;
  testId: mongoose.Types.ObjectId;
  answers: any[];
  result: any;
  completedAt: Date;
}

const TestResultSchema = new Schema({
  linkCode: { type: String, required: true, index: true },
  testId: { type: Schema.Types.ObjectId, ref: 'Test', required: true },
  answers: [{ type: Schema.Types.Mixed }],
  result: { type: Schema.Types.Mixed, required: true },
  completedAt: { type: Date, default: Date.now }
});

export default mongoose.model<ITestResult>('TestResult', TestResultSchema);
