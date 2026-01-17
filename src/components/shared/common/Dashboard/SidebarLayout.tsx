"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { SignedIn, useAuth, UserButton } from "@clerk/nextjs";
import { Coins, Images, SquareTerminal } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { ReactNode } from "react";
import NavbarDashboard from "./NavbarDashboard";
import { Toaster } from "@/components/ui/toaster";
import useGetTitleNavbar from "@/hooks/useGetTitleNavbar";
import Link from "next/link";

const SidebarLayout = ({ children }: { children: ReactNode }) => {
  const { userId: clerkUserId } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const LEMON_PAYMENT_SHARED_URL = `https://articon-ai.lemonsqueezy.com/buy/5265823d-2688-43aa-a88d-57c30580cc66?discount=0&checkout[custom][user_id]=${clerkUserId}`;

  return (
    <>
      <aside className="inset-y fixed left-0 z-20 flex h-full flex-col border-r">
        <div className="border-b p-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Home"
            onClick={() => router.push("/")}
          >
            <Image
              src={"/img/logo/Croissant.svg"}
              alt="logo"
              width={25}
              height={25}
            />
          </Button>
        </div>
        <nav className="grid gap-1 p-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn("rounded-lg", {
                  "bg-muted": pathname.includes("playground"),
                })}
                aria-label="Playground"
                onClick={() => router.push("/dashboard/playground")}
              >
                <SquareTerminal className="size-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={5}>
              Playground
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn("rounded-lg", {
                  "bg-muted": pathname.includes("collection"),
                })}
                aria-label="Collection"
                onClick={() => router.push("/dashboard/collection")}
              >
                <Images className="size-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={5}>
              Collection
            </TooltipContent>
          </Tooltip>
        </nav>
        <SignedIn>
          <nav className="mt-auto grid gap-1 p-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  aria-label="Buy Credits"
                  href={LEMON_PAYMENT_SHARED_URL}
                  target="_blank"
                  className="p-2 hover:bg-slate-100 rounded-md"
                >
                  <Coins className="size-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={5}>
                Buy Credits
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn("mt-auto rounded-lg", {
                    "bg-muted": pathname.includes("changelog"),
                  })}
                  aria-label="Buy Credits"
                  onClick={() => router.push("/dashboard/changelog")}
                >
                  <Image
                    src={
                      "https://static.wikia.nocookie.net/minecraft_gamepedia/images/e/e9/Book_and_Quill_JE2_BE2.png/revision/latest?cb=20240724193510"
                    }
                    width={20}
                    height={20}
                    alt="changelog"
                    className="size-5"
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={5}>
                Book & Quil
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="mt-auto rounded-lg"
                  aria-label="Account"
                >
                  <UserButton />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={5}>
                Account
              </TooltipContent>
            </Tooltip>
          </nav>
        </SignedIn>
      </aside>
      <div className="flex flex-col">
        <NavbarDashboard title={useGetTitleNavbar(pathname)!} />
        {children}
        <Toaster />
      </div>
    </>
  );
};

export default SidebarLayout;
