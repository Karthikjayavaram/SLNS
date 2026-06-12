import mongoose, { Schema, Document } from 'mongoose';

export interface IGalleryItem extends Document {
  title?: string;
  imageUrl: string;
  category: string;
  beforeImageUrl?: string;
  createdAt: Date;
}

const GalleryItemSchema: Schema = new Schema({
  title: { type: String },
  imageUrl: { type: String, required: true },
  category: { type: String, required: true },
  beforeImageUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.GalleryItem || mongoose.model<IGalleryItem>('GalleryItem', GalleryItemSchema);
