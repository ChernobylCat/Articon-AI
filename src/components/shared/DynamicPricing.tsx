"use client";

import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/server/client";
import { useGetCurrencySymbol } from "@/hooks/useGetCurrencySymbol";
import { cn } from "@/lib/utils";
import { Skeleton } from "../ui/skeleton";
import { useRouter } from "next/navigation";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { IconSandbox } from "@tabler/icons-react";

const DynamicPricing = () => {
  const router = useRouter();

  const { isLoading, isFetched, data } =
    trpc.mainRoutes.currency.getPricing.useQuery();
  const [selectedCurrency, setSelectedCurrency] = useState("IDR");
  const currencySymbol = useGetCurrencySymbol(selectedCurrency);

  let localePricing: any;
  if (isFetched) {
    localePricing = data?.filter((it) => it.currency === selectedCurrency);
  }

  return (
    <div id="Pricing" className="flex justify-center items-center mt-12 px-12">
      <div className="w-[1000px]">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-semibold italic text-[21px]">Pricing</h1>
            <hr className="border border-black w-24 " />
          </div>
          <div>
            <p>Currency Setting</p>
            <Select
              value={selectedCurrency}
              onValueChange={(e) => setSelectedCurrency(e)}
              disabled={!isFetched}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Currency" />
              </SelectTrigger>
              <SelectContent defaultValue={"IDR"}>
                <SelectItem value="EUR">EUR</SelectItem>
                <SelectItem value="GBP">GBP</SelectItem>
                <SelectItem value="IDR">IDR</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="min-[1200px]:flex max-[1200px]:grid max-[1200px]:grid-cols-2 max-[600px]:grid-cols-1 justify-center max-xs:gap-4 gap-10 mt-4">
          <div className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border shadow-md rounded-[24px]">
            <h1 className="font-bold text-[36px]">Free</h1>
            <div className="text-center">
              <p className="text-sm italic">You&apos;ll Receive</p>
              <p className="font-bold text-2xl">2 Free Credit</p>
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
                  onClick={() => router.push("sign-up")}
                  className="w-full"
                >
                  Sign up
                </Button>
              </SignedOut>
            </div>
          </div>
          {isFetched &&
            localePricing?.map((it: any, i: number) => (
              <div
                key={i}
                className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border shadow-md rounded-[24px]"
              >
                <h1
                  className={cn("font-bold", {
                    "text-[36px]": it.currency !== "IDR",
                    "text-[30px] mt-1": it.currency === "IDR",
                  })}
                >
                  {currencySymbol}
                  {it.value}
                </h1>
                <div className="text-center">
                  <p className="text-sm italic">You&apos;ll Receive</p>
                  <p className="font-bold text-2xl">{it.credits} Credits</p>
                </div>
                <Button className="w-full">Buy Credits</Button>
              </div>
            ))}

          {isLoading && (
            <>
              <Skeleton className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border rounded-[24px]" />
              <Skeleton className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border rounded-[24px]" />
              <Skeleton className="flex flex-col items-center min-[1200px]:w-[224px] justify-between h-[350px] p-8 border rounded-[24px]" />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DynamicPricing;
