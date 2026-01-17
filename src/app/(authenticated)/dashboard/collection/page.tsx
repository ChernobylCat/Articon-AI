"use client";

import { trpc } from "@/server/client";
import { useUser } from "@clerk/nextjs";
import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HumanizeSlug } from "@/lib/utils";
import { IconDownload, IconAdjustments } from "@tabler/icons-react";
import Image from "next/image";
import { IGeneratedImage } from "@/lib/database/models/generated_image.model";
import { GetUserCollectionOutput } from "@/server/routers/users";
import DeleteConfirmation from "@/components/shared/common/DeleteConfirmation";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";

const CollectionPage = () => {
  const { user } = useUser();

  const {
    data,
    isFetched,
  }: { data: GetUserCollectionOutput; isFetched: boolean } =
    trpc.mainRoutes.users.getUserCollection.useQuery({
      clerkUserId: user?.id!,
    });

  return (
    <div className="p-6">
      <p className="font-semibold text-xl mb-5">This is your Collection!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4 gap-4">
        {isFetched ? (
          data!.length >= 1 ? (
            data?.map((it: IGeneratedImage, i: number) => (
              <div key={i} className="p-4 bg-[#F5F5F5] w-full rounded-xl">
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge>{HumanizeSlug(it.generationModel)}</Badge>
                  <Badge>{HumanizeSlug(it.quality)}</Badge>
                  <Badge>{it.resolution}</Badge>
                  <span>
                    BG Color: <Badge>{it.bgColor}</Badge>
                  </span>
                  <span>
                    Color Schema: <Badge>{it.colorScheme}</Badge>
                  </span>
                  <span>
                    Design Style: <Badge>{it.designStyle}</Badge>
                  </span>
                </div>
                <div className="relative flex flex-col justify-center w-full">
                  <Image
                    src={it.path}
                    width={640}
                    height={640}
                    alt="generated image"
                    className="rounded-xl shadow-md border hover:opacity-85 transition-all"
                  />
                  <div className="absolute flex justify-center w-full bottom-4 ">
                    <Link href={it.path} target="_blank">
                      <Button
                        size={"sm"}
                        title="Download in high-res"
                        className="rounded-none rounded-s-full bg-blue-500 hover:bg-blue-400"
                      >
                        <IconDownload />
                      </Button>
                    </Link>

                    <Tooltip>
                      <TooltipTrigger>
                        <Button
                          size={"sm"}
                          title="Use this as preset (Coming Soon)"
                          className="rounded-none"
                          disabled
                        >
                          <IconAdjustments />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Use this as preset (Coming Soon)</p>
                      </TooltipContent>
                    </Tooltip>
                    <DeleteConfirmation imageId={it._id.toString()} />
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="font-semibold">Prompt: </h3>
                  <div className="mt-1 bg-white p-5 rounded-xl">
                    {it.prompt}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>You haven&apos;t generated anything yet.</p>
          )
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
