import { publicProcedure, router } from "../trpc";
import Currency from "./currency";
import Generation from "./generation/openAi";
import Images from "./images";
import ShowcaseImages from "./images/showcaseImages";
import Payment from "./payment";
import Users from "./users";

export const MainRoutes = router({
  showcaseImages: ShowcaseImages,
  currency: Currency,
  users: Users,
  images: Images,
  generation: Generation,
  payment: Payment,
  hello: publicProcedure.query(({ ctx }) => {
    return {
      greeting: `Hello!`,
    };
  }),
});
