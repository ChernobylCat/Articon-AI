"use client";

import React from "react";
import SettingsDrawer from "./SettingsDrawer";
import { trpc } from "@/server/client";
import { useUser } from "@clerk/nextjs";
import { Badge } from "@/components/ui/badge";
import ActivateLicenseModal from "../ActivateLicenseModal";

type NavbarDashboardProps = {
  title: string;
};

const NavbarDashboard = ({ title }: NavbarDashboardProps) => {
  const { user } = useUser();

  const { data, isFetched } = trpc.mainRoutes.users.getUserCredit.useQuery({
    clerkUserId: user?.id!,
  });

  return (
    <header className="sticky top-0 z-10 flex h-[57px] items-center gap-4 border-b bg-background px-4">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex px-2 py-1 rounded-full border">
          <p className="text-sm">You have</p>
          <Badge className="ml-1.5">{isFetched && data} Credits</Badge>
        </div>
        <ActivateLicenseModal />
      </div>
      {/* <SettingsDrawer /> */}
    </header>
  );
};

export default NavbarDashboard;
