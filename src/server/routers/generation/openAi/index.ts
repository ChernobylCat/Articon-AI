import { OpenAiImageGeneration } from "@/server/actions/auth/generation/openAi";
import { publicProcedure, router } from "@/server/trpc";
import { z } from "zod";

const Generation = router({
  doGenerateImage: publicProcedure
    .input(
      z.object({
        clerkUserId: z.string(),
        prompt: z.string(),
        model: z.union([z.literal("dall-e-2"), z.literal("dall-e-3")]),
        quality: z.union([
          z.literal("standard"),
          z.literal("hd"),
          z.undefined(),
        ]),
        resolution: z.union([
          z.literal("256x256"),
          z.literal("512x512"),
          z.literal("1024x1024"),
          z.literal("1792x1024"),
          z.literal("1024x1792"),
          z.undefined(),
        ]),
        n: z.number(),
        designStyle: z.string(),
        colorScheme: z.string(),
        bgColor: z.string(),
        creditFee: z.number(),
      })
    )
    .mutation(async (opts) => {
      return await OpenAiImageGeneration({ ...opts.input });
    }),
});

export default Generation;
