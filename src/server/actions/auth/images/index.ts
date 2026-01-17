import GeneratedImageModel from "@/lib/database/models/generated_image.model";
import { errorHandler } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { connectToMongoDatabase } from "@/lib/database/mongoose";

export const InsertImage = async (image: CreateGeneratedImageParams) => {
  try {
    // await connectToMongoDatabase();

    const newImage = await GeneratedImageModel.create(image);

    return JSON.parse(JSON.stringify(newImage));
  } catch (error) {
    errorHandler(error);
  }
};

export const getImageById = async (imgId: string) => {
  try {
    // await connectToMongoDatabase();

    const image = await GeneratedImageModel.findOne({
      _id: imgId,
    });

    return JSON.parse(JSON.stringify(image));
  } catch (error) {
    errorHandler(error);
  }
};

export const setPathImage = async (imgId: string, s3Path: string) => {
  try {
    // await connectToMongoDatabase();

    const updatedImage = await GeneratedImageModel.findByIdAndUpdate(
      imgId,
      {
        path: s3Path,
      },
      { new: true }
    );

    return JSON.parse(JSON.stringify(updatedImage));
  } catch (error) {
    errorHandler(error);
  }
};

export const deleteImageById = async ({
  imageId,
  path,
}: {
  imageId: string;
  path: string;
}) => {
  try {
    const imageById = await GeneratedImageModel.findOneAndDelete({
      _id: imageId,
    });
    if (imageById) {
      revalidatePath(path);
    }
  } catch (error) {
    errorHandler(error);
  }
};
