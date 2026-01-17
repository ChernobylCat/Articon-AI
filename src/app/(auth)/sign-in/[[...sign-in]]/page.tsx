"use client";

import { SignIn } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";
import React from "react";

const SignInPage = () => {
  const searchParams = useSearchParams();
  console.log("searchParams: ", searchParams.get("planId"));

  return (
    <div className="w-full h-full min-h-screen flex items-center justify-center">
      <SignIn />
    </div>
  );
};

export default SignInPage;
