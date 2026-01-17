"use client";

import React from "react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { SignedIn, SignedOut, useAuth } from "@clerk/nextjs";
import { IconSandbox } from "@tabler/icons-react";
import Link from "next/link";

const StaticPricing = () => {
  const { userId: clerkUserId } = useAuth();
  const router = useRouter();

  return (
    <div id="Pricing" className="flex justify-center items-center mt-12 px-12">
      <div className="w-[1000px]">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-semibold italic text-[21px]">Pricing</h1>
            <hr className="border border-black w-24 " />
          </div>
        </div>
        <div className="min-[1200px]:flex max-[1200px]:grid max-[1200px]:grid-cols-2 max-[600px]:grid-cols-1 justify-center max-xs:gap-4 gap-10 mt-4">
          <div className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border shadow-md rounded-[24px]">
            <h1 className="font-bold text-[36px]">Free</h1>
            <div className="text-center">
              <p className="text-sm italic">You&apos;ll Receive</p>
              <p className="font-bold text-xl">2 Free Credits</p>
            </div>
            <div className="w-full">
              <p className="mb-2 text-xs text-[#8B8B8B]">
                *No Credit Card Required
              </p>
              <SignedIn>
                <Button
                  onClick={() => router.push("sign-up")}
                  className="w-full"
                >
                  Playground <IconSandbox className="size-4 ml-2" />
                </Button>
              </SignedIn>
              <SignedOut>
                <Button
                  onClick={() => router.push("/sign-up")}
                  className="w-full"
                >
                  Sign up
                </Button>
              </SignedOut>
            </div>
          </div>
          <div className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border shadow-md rounded-[24px]">
            <h1 className={cn("font-bold text-[36px]")}>$ 5</h1>
            <div className="text-center">
              <p className="text-sm italic">You&apos;ll Receive</p>
              <p className="font-bold text-2xl">40 Credits</p>
            </div>
            <SignedOut>
              <Button
                onClick={() => router.push("/sign-up")}
                className="w-full"
              >
                Buy Credits
              </Button>
            </SignedOut>
            <SignedIn>
              <Link
                className="w-full"
                href={`https://articon-ai.lemonsqueezy.com/buy/068cd26a-68b7-4312-b9c6-3a6f331037db?discount=0&checkout[custom][user_id]=${clerkUserId}`}
              >
                <Button className="w-full">Buy Credits</Button>
              </Link>
            </SignedIn>
          </div>
          <div className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border shadow-md rounded-[24px]">
            <h1 className={cn("font-bold text-[36px]")}>$ 15</h1>
            <div className="text-center">
              <p className="text-sm italic">You&apos;ll Receive</p>
              <p className="font-bold text-2xl">150 Credits</p>
            </div>
            <SignedOut>
              <Button
                onClick={() => router.push("/sign-up")}
                className="w-full"
              >
                Buy Credits
              </Button>
            </SignedOut>
            <SignedIn>
              <Link
                className="w-full"
                href={`https://articon-ai.lemonsqueezy.com/buy/03d5a72d-27b4-4f07-ac50-f4cf0089393a?discount=0&checkout[custom][user_id]=${clerkUserId}`}
              >
                <Button className="w-full">Buy Credits</Button>
              </Link>
            </SignedIn>
          </div>
          <div className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border shadow-md rounded-[24px]">
            <h1 className={cn("font-bold text-[36px]")}>$ 25</h1>
            <div className="text-center">
              <p className="text-sm italic">You&apos;ll Receive</p>
              <p className="font-bold text-2xl">300 Credits</p>
            </div>
            <SignedOut>
              <Button
                onClick={() => router.push("/sign-up")}
                className="w-full"
              >
                Buy Credits
              </Button>
            </SignedOut>
            <SignedIn>
              <Link
                className="w-full"
                href={`https://articon-ai.lemonsqueezy.com/buy/e6f7b292-c205-4210-af1b-4bfb16fb2bbe?discount=0&checkout[custom][user_id]=${clerkUserId}`}
              >
                <Button className="w-full">Buy Credits</Button>
              </Link>
            </SignedIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticPricing;
