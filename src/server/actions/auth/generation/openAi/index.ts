"use server";

import OpenAI from "openai";
import { errorHandler } from "@/lib/utils";
import { s3PutObjectImage } from "@/lib/aws/s3";
import { axiosConvertImageToBase64 } from "@/lib/serverUtils";
import { RealEsrganUpscaling } from "../replicate";
import { getImageById, InsertImage, setPathImage } from "../../images";
import { OPEN_AI_SECRET_KEY } from "@/constant";
import { deductUserCredit, getUserById } from "../../user";

type OpenAiImageGenerationProps = {
  clerkUserId: string;
  prompt: string;
  model: "dall-e-2" | "dall-e-3";
  quality?: "standard" | "hd" | undefined;
  resolution?:
    | "256x256"
    | "512x512"
    | "1024x1024"
    | "1792x1024"
    | "1024x1792"
    | undefined;
  n: number;
  designStyle: string;
  colorScheme: string;
  bgColor: string;
  creditFee: number;
};

const openAi = new OpenAI({
  apiKey: OPEN_AI_SECRET_KEY || "My API KEY",
});

export const OpenAiImageGeneration = async ({
  clerkUserId,
  prompt,
  model,
  quality,
  resolution,
  n,
  designStyle,
  colorScheme,
  bgColor,
  creditFee,
}: OpenAiImageGenerationProps) => {
  try {
    // Get User to Get Credit Balance
    const user = await getUserById(clerkUserId);

    if (!user) throw new Error("User not found!");

    if (user.creditBalance < Math.abs(creditFee))
      throw new Error("Insufficient Credits!");

    // Setup Final Prompt
    const PromptV1 = `Create a professional 64x64 pixel icon featuring ${prompt}. with ${designStyle} style design with ${colorScheme} accents. The icon should have realistic lighting, making them appear highly polished. Ensure the icon is well-proportioned, with the ONLY MAIN focus centered. Symmetry can make the design feel more harmonious. Use dark background elements or textures that enhance the main icon but do not overpower it. A ${bgColor} and soft vignette can lift the icon off the background without detracting from the main focus. Consider framing elements or borders that provide context to the design and help it stand out more effectively WITH NO ADDITIONAL ELEMENTS OUTSIDE THE FRAME, especially against varying background colors. Apply shadow or glow effects to separate the icon from the background, creating a sense of depth. This could also include subtle embossing or engraving-style effects.`;

    // Do Generate Image
    let OpenAiConfig: OpenAIConfigParams = {
      prompt: PromptV1,
      model,
      quality,
      resolution,
      n: Number(n),
      response_format: "url",
    };

    console.log("= = = = = = = = = = = = = = = = User: ", user);
    console.log("= = = = = = = = = = = = = = = = OpenAiConfig: ", OpenAiConfig);
    console.log("= = = = = = = = = = = = = = = = PromptV1: ", PromptV1);

    console.log("Step 1 - Image Initiate to Generate");
    const generatedImage = await openAi.images.generate({
      prompt: OpenAiConfig.prompt,
      model: OpenAiConfig.model,
      n: OpenAiConfig.n,
      quality: OpenAiConfig.quality,
      size: OpenAiConfig.resolution,
      response_format: OpenAiConfig.response_format,
    });

    const BUCKETNAME = `articon-ai/generated/${model}`;

    console.log("Step 2 - Generated Image Being Processed");
    const created = Promise.all(
      generatedImage.data.map(async (val) => {
        const imgBody = {
          path: "-",
          prompt,
          quality,
          resolution,
          generationModel: model,
          designStyle,
          colorScheme,
          bgColor,
          user: user._id,
        };

        console.log("Step 3 - Insert Image to Mongo");
        const insertedImage = await InsertImage(imgBody);
        console.log("THE INSERTED IMAGE: ", insertedImage);

        // Upscale 4x With Replicate
        let base64Image;
        if (model === "dall-e-3") {
          const imageUrlToBase64 = await axiosConvertImageToBase64(val.url!);
          base64Image = imageUrlToBase64;
        } else {
          console.log("Step 4 - Upscale Image");
          const imageScaledOutputUrl = await RealEsrganUpscaling(val.url);
          const imageUrlToBase64 = await axiosConvertImageToBase64(
            imageScaledOutputUrl
          );
          base64Image = imageUrlToBase64;
        }

        console.log("Step 5 - Upload Upscaled Image to S3");
        const uploadImage = await s3PutObjectImage(
          BUCKETNAME,
          base64Image,
          insertedImage._id
        );

        console.log("Step 6 - Get Created Image by ID");
        const createdImage = await getImageById(insertedImage._id);
        const S3ImagePath = `https://articon-ai.s3.ap-southeast-2.amazonaws.com/generated/${model}/${createdImage._id}`;

        console.log("Step 7 - Set Path to Previously Inserted Image");
        await setPathImage(createdImage._id, S3ImagePath);

        console.log("THE UPLOAD IMAGE: ", uploadImage);
        return S3ImagePath;
      })
    )
      .then(async (data) => {
        // Deduct User Credit
        await deductUserCredit(user._id, creditFee);

        return data;
      })
      .catch((err) => {
        errorHandler(err);
      })
      .finally(() => {
        console.log("Procedure Completed");
      });

    return created;
  } catch (error) {
    errorHandler(error);
  }
};
