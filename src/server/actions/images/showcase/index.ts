import ShowcaseModel from "@/lib/database/models/showcase.model";
import { errorHandler } from "@/lib/utils";

export const getPartialImageShowcase = async () => {
  try {
    const images = await ShowcaseModel.find({
      url: {
        $in: [
          /img-d0TfqNO5God2kPXKMfOJGTjr.png/,
          /img-RDUwneAdmYTKlbbevool8BJO.png/,
          /img-F3iT6vDmRkhuscN01C1AYgv2.png/,
          /img-SVO13jvrpauR6v5O55LbGZZi.png/,
        ],
      },
    });

    return images;
  } catch (error) {
    errorHandler(error);
  }
};

export const getAllImageShowcase = async () => {
  try {
    // await connectToMongoDatabase();

    const images = await ShowcaseModel.find();

    return JSON.parse(JSON.stringify(images));
  } catch (error) {
    errorHandler(error);
  }
};
