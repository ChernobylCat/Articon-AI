import GeneratedImageModel, {
  IGeneratedImage,
} from "@/lib/database/models/generated_image.model";
import UserModel from "@/lib/database/models/user.model";
import { connectToMongoDatabase } from "@/lib/database/mongoose";
import { errorHandler } from "@/lib/utils";

export const createUser = async (user: CreateUserParams) => {
  try {
    // await connectToMongoDatabase();

    const newUser = await UserModel.create(user);

    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    errorHandler(error);
  }
};

export const getUserCredit = async (clerkUserId: string) => {
  try {
    const user = await UserModel.findOne({
      clerkId: clerkUserId,
    });

    if (!user) throw new Error("User not found");

    return user.creditBalance;
  } catch (error) {
    errorHandler(error);
  }
};

export const deductUserCredit = async (userId: string, creditFee: number) => {
  try {
    const updatedUserCredits = await UserModel.findOneAndUpdate(
      { _id: userId },
      { $inc: { creditBalance: creditFee } },
      { new: true }
    );

    if (!updatedUserCredits) throw new Error("User credits update failed");

    return updatedUserCredits;
  } catch (error) {
    errorHandler(error);
  }
};

export const getUserCollection = async (
  clerkUserId: string | undefined
): Promise<IGeneratedImage[] | undefined> => {
  try {
    const user = await UserModel.findOne({
      clerkId: clerkUserId,
    });

    if (!user) throw new Error("User not found");

    const collection = await GeneratedImageModel.find({
      user: user._id,
    });

    return collection;
  } catch (error) {
    errorHandler(error);
  }
};

export const getUserById = async (clerkUserId: string | undefined) => {
  try {
    //   await connectToMongoDatabase();

    const user = await UserModel.findOne({
      clerkId: clerkUserId,
    });

    if (!user) throw new Error("User not found");

    return user;
  } catch (error) {
    errorHandler(error);
  }
};

export const connectAndUpdateUserCreditBalanceByClerkId = async (
  clerkId: string,
  creditBalance: number
) => {
  try {
    await connectToMongoDatabase();

    const updatedUserCredits = await UserModel.findOneAndUpdate(
      {
        clerkId: clerkId,
      },
      { $inc: { creditBalance } },
      { new: true }
    );

    if (!updatedUserCredits) throw new Error("User credits update failed");

    return JSON.parse(JSON.stringify(updatedUserCredits));
  } catch (error) {
    errorHandler(error);
  }
};

export const connectAndGetUserById = async (userId: string | undefined) => {
  try {
    await connectToMongoDatabase();

    const user = await UserModel.findById(userId);

    if (!user) throw new Error("User not found");

    return user;
  } catch (error) {
    errorHandler(error);
  }
};

export const connectAndGetUserByClerkId = async (
  clerkUserId: string | undefined
) => {
  try {
    await connectToMongoDatabase();

    console.log("clerkUserId: ", clerkUserId);

    const user = await UserModel.findOne({
      clerkId: clerkUserId,
    });

    if (!user) throw new Error("User not found");

    return user;
  } catch (error) {
    errorHandler(error);
  }
};
