import { LEMON_API_KEY } from "@/constant";
import LicenseModel from "@/lib/database/models/license.model";
import OrderModel from "@/lib/database/models/order.model";
import { connectToMongoDatabase } from "@/lib/database/mongoose";
import { errorHandler } from "@/lib/utils";
import axios from "axios";
import { connectAndUpdateUserCreditBalanceByClerkId } from "../user";

export const activateLicense = async (
  key: string,
  instance: string,
  clerkId: string
) => {
  try {
    // const url = "";
    return axios
      .post(
        "/v1/licenses/activate",
        {
          license_key: key,
          instance_name: instance,
        },
        {
          baseURL: "https://api.lemonsqueezy.com",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + LEMON_API_KEY,
          },
        }
      )
      .then(async (vals) => {
        let creditBalance = 0;

        // Get Order Detail
        const order = await connectAndGetOrderByOrderId(
          String(vals.data.meta.order_id)
        );

        if (!order) throw new Error("Order Id Not Found!");

        if (order) {
          const orderProductName: string =
            order.orderDetail.data.attributes.first_order_item.product_name;
          const orderVariantName: string =
            order.orderDetail.data.attributes.first_order_item.variant_name;

          if (
            orderProductName.includes("40 Credits") ||
            orderVariantName.includes("40 Credits")
          ) {
            creditBalance = 40;
          } else if (
            orderProductName.includes("150 Credits") ||
            orderVariantName.includes("150 Credits")
          ) {
            creditBalance = 150;
          } else if (
            orderProductName.includes("300 Credits") ||
            orderVariantName.includes("300 Credits")
          ) {
            creditBalance = 300;
          } else {
            throw new Error("Invalid Product");
          }
        } else {
          throw new Error("Invalid Order");
        }

        // Update User Credits Based on Order Detail
        const user = await connectAndUpdateUserCreditBalanceByClerkId(
          clerkId,
          creditBalance
        );

        return {
          updatedUser: user,
          activationDetail: vals.data,
        };
      })
      .catch(function (error) {
        if (error.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          console.log(error.response.data);
          return error.response.data;
        } else if (error.request) {
          // The request was made but no response was received
          // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
          // http.ClientRequest in node.js
          console.log(error.request);
        } else {
          // Something happened in setting up the request that triggered an Error
          console.log(error.message);
        }
        // console.log(error.config);
      });
  } catch (error) {
    console.error("Axios Error: ", error);
    errorHandler(error);
    return error;
  }
};

export const connectAndGetOrderByOrderId = async (orderId: string) => {
  try {
    await connectToMongoDatabase();

    const orderDetail = await OrderModel.findOne({
      orderId,
    });

    return JSON.parse(JSON.stringify(orderDetail));
  } catch (error) {
    errorHandler(error);
  }
};

export const connectAndCreateOrder = async (
  userId: string,
  orderDetail: any
) => {
  try {
    await connectToMongoDatabase();

    const orderPayload = {
      orderDetail: orderDetail,
      buyer: userId,
      orderId: orderDetail.data.id,
      storeId: orderDetail.data.attributes.store_id,
      customerId: orderDetail.data.attributes.customer_id,
      identifier: orderDetail.data.attributes.identifier,
      orderNumber: orderDetail.data.attributes.order_number,
      userName: orderDetail.data.attributes.user_name,
      userEmail: orderDetail.data.attributes.user_email,
      status: orderDetail.data.attributes.status,
      refunded: orderDetail.data.attributes.refunded,
      refundedAt: orderDetail.data.attributes.refunded_at,
      testMode: orderDetail.data.attributes.test_mode,
    };

    const newOrder = await OrderModel.create(orderPayload);

    return JSON.parse(JSON.stringify(newOrder));
  } catch (error) {
    errorHandler(error);
  }
};

export const connectAndCreateLicense = async (
  userId: string,
  licenseDetail: any
) => {
  try {
    await connectToMongoDatabase();

    const licensePayload = {
      licenseDetail: licenseDetail,
      buyer: userId,
      licenseId: licenseDetail.data.id,
      storeId: licenseDetail.data.attributes.store_id,
      customerId: licenseDetail.data.attributes.customer_id,
      orderId: licenseDetail.data.attributes.order_id,
      orderItemId: licenseDetail.data.attributes.order_item_id,
      productId: licenseDetail.data.attributes.product_id,
      userName: licenseDetail.data.attributes.user_name,
      userEmail: licenseDetail.data.attributes.user_email,
      status: licenseDetail.data.attributes.status,
      testMode: licenseDetail.data.attributes.test_mode,
    };

    const newLicense = await LicenseModel.create(licensePayload);

    return JSON.parse(JSON.stringify(newLicense));
  } catch (error) {
    errorHandler(error);
  }
};

export const connectAndUpdateLicense = async (
  licenseId: string,
  licenseDetail: any
) => {
  try {
    await connectToMongoDatabase();

    const licensePayload = {
      licenseDetail: licenseDetail,
      licenseId: licenseDetail.data.id,
      storeId: licenseDetail.data.attributes.store_id,
      customerId: licenseDetail.data.attributes.customer_id,
      orderId: licenseDetail.data.attributes.order_id,
      orderItemId: licenseDetail.data.attributes.order_item_id,
      productId: licenseDetail.data.attributes.product_id,
      userName: licenseDetail.data.attributes.user_name,
      userEmail: licenseDetail.data.attributes.user_email,
      status: licenseDetail.data.attributes.status,
      testMode: licenseDetail.meta.test_mode,
    };

    const updatedOrder = await LicenseModel.findOneAndUpdate(
      {
        licenseId: licenseId,
      },
      {
        $set: licensePayload,
      },
      { new: true }
    );

    return JSON.parse(JSON.stringify(updatedOrder));
  } catch (error) {
    errorHandler(error);
  }
};
