"use client";

import { SignUp } from "@clerk/nextjs";
// import { useSearchParams } from "next/navigation";
import React from "react";

const SignOutPage = () => {
  // const searchParams = useSearchParams();

  // const definePaymentUrlFallback = (param: string | null) => {
  //   switch (param) {
  //     case "d88eb5fe-8f00-41da-b175-55f075afc251": // $5
  //       return "https://articon-ai.lemonsqueezy.com/buy/d88eb5fe-8f00-41da-b175-55f075afc251?discount=0";
  //     case "57273c64-c877-4327-a819-cb68e0d369d6": // $ 15
  //       return "https://articon-ai.lemonsqueezy.com/buy/57273c64-c877-4327-a819-cb68e0d369d6?discount=0";
  //     case "e3e249a0-55a3-415c-b5ed-cdbf30d7f502": // $25
  //       return "https://articon-ai.lemonsqueezy.com/buy/e3e249a0-55a3-415c-b5ed-cdbf30d7f502?discount=0";
  //     default:
  //       return "/";
  //   }
  // };

  return (
    <div className="w-full h-full min-h-screen flex items-center justify-center">
      <SignUp />
    </div>
  );
};

export default SignOutPage;
