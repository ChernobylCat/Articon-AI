import { model, models, Schema, Types, Document, Model } from "mongoose";

interface LicenseDetail {
  // Define the structure of your licenseDetail object here if known.
  // For example, if licenseDetail contains specific fields, add them here.
  // If it's a generic object, you can use:
  [key: string]: any;
}

export interface ILicense extends Document {
  _id: Types.ObjectId;
  licenseDetail: LicenseDetail; // Add specific fields if the structure is known
  buyer?: Types.ObjectId; // Refers to a User object
  licenseId?: string;
  storeId?: number;
  customerId?: number;
  orderId?: number;
  orderItemId?: number;
  productId?: number;
  userName?: string;
  userEmail?: string;
  status?: string;
  testMode?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const LicenseSchema = new Schema({
  licenseDetail: {
    type: Object,
    required: true,
  },
  buyer: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  licenseId: {
    type: String,
  },
  storeId: {
    type: Number,
  },
  customerId: {
    type: Number,
  },
  orderId: {
    type: Number,
  },
  orderItemId: {
    type: Number,
  },
  productId: {
    type: Number,
  },
  userName: {
    type: String,
  },
  userEmail: {
    type: String,
  },
  status: {
    type: String,
  },
  testMode: {
    type: Boolean,
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const LicenseModel =
  (models.License as Model<ILicense>) ||
  model<ILicense>("License", LicenseSchema);

export default LicenseModel;
