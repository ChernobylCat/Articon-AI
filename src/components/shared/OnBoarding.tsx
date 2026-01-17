"use client";

import Image from "next/image";
import React from "react";
import { IconConfetti } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { SignedIn, SignedOut } from "@clerk/nextjs";

const OnBoarding = () => {
  const router = useRouter();
  return (
    <div className="flex max-[1120px]:flex-wrap w-full mt-24 items-center justify-center ">
      <div className="flex flex-col gap-6">
        <h1 className="text-7xl ">Dream.</h1>
        <h1 className="text-7xl ">Illustrate.</h1>
        <h1 className="text-7xl ">Transform.</h1>
      </div>

      <div className="flex justify-center w-auto h-auto min-[945px]:px-3">
        <Image
          src={"/img/abstract-glass.png"}
          alt="abstract-glass"
          width={180}
          height={180}
        />
      </div>

      <div className="max-xs:px-8 flex flex-col justify-center gap-3">
        <p className="text-[16px] font-medium">
          Easily craft custom icons for your website, apps, or brand{" "}
          <br className="max-xs:hidden" /> with our smart AI icon maker.
        </p>
        <p className="max-xs:text-[28px] text-[32px] leading-[38px] font-medium">
          Our Difference <br /> Is In The Finishing • • •
        </p>
        <SignedIn>
          <button
            onClick={() => router.push("/dashboard/playground")}
            className="bg-black text-white px-14 py-2 rounded-[6px] flex gap-2 items-center justify-center"
          >
            Get Started <IconConfetti />
          </button>
        </SignedIn>
        <SignedOut>
          <button
            onClick={() => router.push("/sign-in")}
            className="bg-black text-white px-14 py-2 rounded-[6px] flex gap-2 items-center justify-center"
          >
            Get Started <IconConfetti />
          </button>
        </SignedOut>
        <p>*No Credit Card Required</p>
      </div>
    </div>
  );
};

export default OnBoarding;
