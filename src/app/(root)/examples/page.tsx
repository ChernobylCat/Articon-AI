"use client";

import { trpc } from "@/server/client";
import React from "react";
import "./style.css";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { IconArrowLoopLeft } from "@tabler/icons-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ExamplesPage = () => {
  const router = useRouter();
  const { isFetched, data } =
    trpc.mainRoutes.showcaseImages.getAllImageShowcase.useQuery();

  return (
    <div className="min-h-screen p-24">
      <div className="flex justify-between mb-12">
        <div>
          <h1 className="font-semibold italic text-[21px]">
            Here are some of our examples
          </h1>
          <p className="mt-[-8px]">
            Please note that most of these generated images are created using{" "}
            {""}
            <b>DALL-E 3.</b>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <IconArrowLoopLeft />
          <Button onClick={() => router.push("/")}>Go Back</Button>
        </div>
      </div>

      {isFetched ? (
        <div className="flex flex-wrap gap-4 justify-around items-center w-full">
          {data?.map((item: any, i: number) => (
            <Image
              key={i}
              src={item.url}
              alt="collection"
              width={195}
              height={195}
              className="rounded-[24px] shadow-md"
              loading="lazy"
            />
          ))}
        </div>
      ) : (
        <div className="flex gap-5 items-center">
          <Skeleton className="h-[190px] w-[190px] rounded-xl shadow-md" />
          <Skeleton className="h-[190px] w-[190px] rounded-xl shadow-md" />
          <Skeleton className="h-[190px] w-[190px] rounded-xl shadow-md" />
          <Skeleton className="h-[190px] w-[190px] rounded-xl shadow-md" />
        </div>
      )}
    </div>
  );
};

export default ExamplesPage;
