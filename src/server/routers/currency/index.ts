import { getPricing } from "@/server/actions/currency";
import { publicProcedure, router } from "@/server/trpc";

const Currency = router({
  getPricing: publicProcedure.query(async () => {
    return await getPricing();
  }),
});

export default Currency;
