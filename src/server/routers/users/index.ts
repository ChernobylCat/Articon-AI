import { IGeneratedImage } from "@/lib/database/models/generated_image.model";
import { AppRouter } from "@/server";
import { getUserCollection, getUserCredit } from "@/server/actions/auth/user";
import { publicProcedure, router } from "@/server/trpc";
import { inferProcedureOutput } from "@trpc/server";
import { z } from "zod";

export type GetUserCollectionOutput = inferProcedureOutput<
  AppRouter["mainRoutes"]["users"]["getUserCollection"]
>;

const Users = router({
  getUserCredit: publicProcedure
    .input(
      z.object({
        clerkUserId: z.string(),
      })
    )
    .query(async (opts) => {
      return await getUserCredit(opts.input.clerkUserId);
    }),
  getUserCollection: publicProcedure
    .input(
      z.object({
        clerkUserId: z.string(),
      })
    )
    .query(async (opts): Promise<IGeneratedImage[] | undefined> => {
      return await getUserCollection(opts.input.clerkUserId);
    }),
});

export default Users;
