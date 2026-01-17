import { Document, Model, model, models, Schema, Types } from "mongoose";

export interface IGeneratedImage extends Document {
  _id: Types.ObjectId;
  path: string;
  prompt: string;
  quality: string;
  resolution: string;
  generationModel: string;
  designStyle: string;
  colorScheme: string;
  bgColor: string;
  user: Types.ObjectId; // Assuming user references a Mongoose ObjectId
}

const GeneratedImageSchema = new Schema({
  path: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  quality: {
    type: String,
  },
  resolution: {
    type: String,
  },
  generationModel: {
    type: String,
  },
  designStyle: {
    type: String,
  },
  colorScheme: {
    type: String,
  },
  bgColor: {
    type: String,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: { type: Date, default: Date.now },
});

const GeneratedImageModel =
  (models?.GeneratedImage as Model<IGeneratedImage>) ??
  model<IGeneratedImage>("GeneratedImage", GeneratedImageSchema);

export default GeneratedImageModel;
