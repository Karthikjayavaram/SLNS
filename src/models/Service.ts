import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  startingPrice: number;
  features: string[];
}

const ServiceSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true },
  startingPrice: { type: Number, required: true },
  features: [{ type: String }],
});

export default mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);
