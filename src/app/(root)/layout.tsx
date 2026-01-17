"use client";

import Footer from "@/components/shared/common/Footer";
import Navbar from "@/components/shared/common/Navbar";
import { Toaster } from "@/components/ui/toaster";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="min-h-screen w-full">
      <Navbar />
      <div>{children}</div>
      <Toaster />
      <Footer />
    </main>
  );
};

export default layout;
