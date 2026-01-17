import React, { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Metadata } from "next";
import SidebarLayout from "@/components/shared/common/Dashboard/SidebarLayout";
import { Toaster as HotToaster } from "react-hot-toast";

// Must Achieve SSR
export const metadata: Metadata = {
  title: "Articon AI - Dashboard",
  description: "A beautiful icon generation using AI",
  icons: "/img/logo/Croissant.svg",
};

const AuthenticatedLayout = ({ children }: { children: ReactNode }) => {
  return (
    <TooltipProvider>
      <main className="grid h-screen w-full pl-[56px]">
        <SidebarLayout>{children}</SidebarLayout>
      </main>
      <HotToaster />
    </TooltipProvider>
  );
};

export default AuthenticatedLayout;
