import { deleteImageById } from "@/server/actions/auth/images";
import { publicProcedure, router } from "@/server/trpc";
import { z } from "zod";

const Images = router({
  deleteImageById: publicProcedure
    .input(
      z.object({
        imageId: z.string(),
        pathname: z.string(),
      })
    )
    .mutation(async (opts) => {
      return await deleteImageById({
        imageId: opts.input.imageId,
        path: opts.input.pathname,
      });
    }),
});

export default Images;
