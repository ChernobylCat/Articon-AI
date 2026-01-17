import { Document, Model, model, models, Schema, Types } from "mongoose";

interface OrderDetail {
  // Define the structure of your orderDetail object here, if known.
  // For example, if orderDetail contains a specific set of fields, add them here.
  // If it's a generic object, you can use:
  [key: string]: any;
}

export interface IOrder extends Document {
  _id: Types.ObjectId;
  orderDetail: OrderDetail; // Add specific fields if the structure is known
  buyer?: Types.ObjectId; // Refers to a User object
  orderId?: string;
  storeId?: number;
  customerId?: number;
  identifier?: string;
  orderNumber?: number;
  userName?: string;
  userEmail?: string;
  status?: string;
  refunded?: boolean;
  refundedAt?: string;
  testMode?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const OrderSchema = new Schema({
  orderDetail: {
    type: Object,
    required: true,
  },
  buyer: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  orderId: {
    type: String,
  },
  storeId: {
    type: Number,
  },
  customerId: {
    type: Number,
  },
  identifier: {
    type: String,
  },
  orderNumber: {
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
  refunded: {
    type: Boolean,
  },
  refundedAt: {
    type: String,
  },
  testMode: {
    type: Boolean,
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const OrderModel =
  (models.Order as Model<IOrder>) || model<IOrder>("Order", OrderSchema);

export default OrderModel;
