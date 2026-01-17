import {
  getAllImageShowcase,
  getPartialImageShowcase,
} from "@/server/actions/images/showcase";
import { publicProcedure, router } from "@/server/trpc";

const ShowcaseImages = router({
  getPartialImageShowcase: publicProcedure.query(async () => {
    return await getPartialImageShowcase();
  }),
  getAllImageShowcase: publicProcedure.query(async () => {
    return await getAllImageShowcase();
  }),
});

export default ShowcaseImages;
