import { model, models, Schema } from "mongoose";

const PricingSchema = new Schema({
  currency: {
    type: String,
  },
  value: {
    type: String,
  },
});

const PricingModel = models.Pricing || model("Pricing", PricingSchema);

export default PricingModel;
