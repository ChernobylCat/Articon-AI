import { activateLicense } from "@/server/actions/auth/payment";
import { publicProcedure, router } from "@/server/trpc";
import { z } from "zod";

const Payment = router({
  activateLicense: publicProcedure
    .input(
      z.object({
        key: z.string(),
        instance: z.string(),
        clerkId: z.string(),
      })
    )
    .mutation(async (opts) => {
      return await activateLicense(
        opts.input.key,
        opts.input.instance,
        opts.input.clerkId
      );
    }),
});

export default Payment;
