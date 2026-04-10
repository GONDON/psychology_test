import mongoose, { Schema, Document } from 'mongoose';

export interface IQuestion {
  id: number;
  text: string;
  type: 'single' | 'multiple' | 'scale';
  options: string[];
  scaleRange?: { min: number; max: number };
}

export interface IAlgorithm {
  type: string;
  scoringRules: any;
  resultMapping: any;
}

export interface ITest extends Document {
  title: string;
  description: string;
  questions: IQuestion[];
  algorithm: IAlgorithm;
  status: 'active' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}

const QuestionSchema = new Schema({
  id: { type: Number, required: true },
  text: { type: String, required: true },
  type: { type: String, enum: ['single', 'multiple', 'scale'], required: true },
  options: [{ type: String }],
  scaleRange: {
    min: Number,
    max: Number
  }
});

const AlgorithmSchema = new Schema({
  type: { type: String, required: true },
  scoringRules: { type: Schema.Types.Mixed, required: true },
  resultMapping: { type: Schema.Types.Mixed, required: true }
});

const TestSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  questions: [QuestionSchema],
  algorithm: { type: AlgorithmSchema, required: true },
  status: { type: String, enum: ['active', 'draft'], default: 'active' }
}, {
  timestamps: true
});

export default mongoose.model<ITest>('Test', TestSchema);
