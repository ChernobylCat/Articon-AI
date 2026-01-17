import { MainRoutes } from "./routers/routes";
import { router } from "./trpc";

export const appRouter = router({
  mainRoutes: MainRoutes,
});

export type AppRouter = typeof appRouter;
