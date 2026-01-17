import { connectToMongoDatabase } from "@/lib/database/mongoose";
import { appRouter } from "@/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

const handler = async (req: Request) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: async () => {
      await connectToMongoDatabase();
      return {};
    },
  });
};

export { handler as GET, handler as POST };
