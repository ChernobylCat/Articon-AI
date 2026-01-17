"use client";
import React from "react";
import { Button } from "../ui/button";
import { trpc } from "@/server/client";
import { IconArrowLoopRight2 } from "@tabler/icons-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Showcase = () => {
  // const isFetched = false;

  const router = useRouter();
  const { isFetching, data, isFetched } =
    trpc.mainRoutes.showcaseImages.getPartialImageShowcase.useQuery();

  // console.log("Images: ", data);

  return (
    <div id="Showcase" className="flex flex-col gap-7 mt-14">
      <div className="flex max-[760px]:flex-col max-[760px]:text-center max-[760px]:gap-4 max-[760px]:items-center justify-center max-[1200px]:px-24 max-[545px]:px-12 max-[1200px]:justify-between min-[1200px]:gap-[300px]">
        <div className="">
          <p className="font-medium italic min-[920px]:text-[21px] max-[920px]:text-[14px]">
            Tired of reading? Let’s skip to the good part—check out{" "}
            <br className="max-[545px]:hidden" /> the results for yourself! ✨
          </p>
        </div>
        <div className="flex gap-3 items-center">
          <IconArrowLoopRight2 />
          <Button
            size={"sm"}
            variant={"outline"}
            onClick={() => router.push("/examples")}
          >
            Explore Our Examples
          </Button>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex items-center justify-center min-[545px]:hidden">
        <div className="grid grid-cols-2 gap-4">
          {isFetched &&
            data?.map((val, i) => (
              <Image
                key={i}
                src={val.url}
                alt="collection"
                width={150}
                height={150}
                className="rounded-[24px] shadow-md"
              />
            ))}
        </div>
      </div>
      {isFetching && <p className="text-center xs:hidden">Image is Fetching</p>}

      {/* Desktop */}
      <div className="flex flex-wrap gap-[35px] px-12 items-center justify-center max-[545px]:hidden">
        {isFetched ? (
          data?.map((val, i) => (
            <Image
              key={i}
              src={val.url}
              alt="collection"
              width={230}
              height={230}
              className="rounded-[24px] shadow-md"
            />
          ))
        ) : (
          <p className="text-center">Image is Fetching</p>
        )}
      </div>
    </div>
  );
};

export default Showcase;
