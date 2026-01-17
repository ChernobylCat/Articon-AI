"use client";

import Advantages from "@/components/shared/Advantages";
import BeOurCustomer from "@/components/shared/BeOurCustomer";
import DalleDescription from "@/components/shared/DalleDescription";
import Faq from "@/components/shared/Faq";
import Included from "@/components/shared/Included";
import OnBoarding from "@/components/shared/OnBoarding";
import Showcase from "@/components/shared/Showcase";
import StaticPricing from "@/components/shared/StaticPricing";
import Script from "next/script";

export default function Home() {
  return (
    <>
      <Script
        src="https://assets.lemonsqueezy.com/lemon.js"
        onLoad={() => {
          console.log("Payment script has loaded");
        }}
      />
      <div className="flex flex-col justify-center w-full">
        <OnBoarding />
        <BeOurCustomer />
        <DalleDescription />
        <Showcase />
        <Advantages />
        <Included />
        <StaticPricing />
        <Faq />

        <div className="">
          {/* <Features />
        <StepsToGenerates />
        <Pricing />
        <Banner /> */}
        </div>
      </div>
    </>
  );
}
