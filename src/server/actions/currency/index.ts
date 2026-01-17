import PricingModel from "@/lib/database/models/pricing.model";
import { errorHandler } from "@/lib/utils";

export const getPricing = async () => {
  try {
    const prices = await PricingModel.find();
    return prices;
  } catch (error) {
    errorHandler(error);
  }
};
