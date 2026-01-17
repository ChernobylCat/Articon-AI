import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export const RealEsrganUpscaling = async (imgUrl?: string): Promise<string> => {
  const output = await replicate.run(
    "nightmareai/real-esrgan:f121d640bd286e1fdc67f9799164c1d5be36ff74576ee11c803ae5b665dd46aa",
    {
      input: {
        image: imgUrl,
        scale: 4,
        face_enhance: false,
      },
    }
  );

  console.log("Real - Esrgan Upscaling 4x: ", output);

  return String(output);
};
