import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import { LogIn } from "lucide-react";
import { IconLayoutCollage, IconSandbox } from "@tabler/icons-react";
import ActivateLicenseModal from "./ActivateLicenseModal";

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  console.log("The Pathname: ", pathname);
  return (
    <header className="flex flex-wrap fixed z-20 backdrop-blur-xl backdrop-brightness-50 sm:justify-start sm:flex-nowrap w-full border-b border-[#ececec] text-sm py-3">
      <nav className="w-full mx-auto px-4 flex flex-wrap basis-full items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={"/img/logo/Croissant.svg"}
            alt="Croissant"
            width={32}
            height={32}
          />
          <Link
            className="sm:order-1 flex-none text-xl font-semibold text-white focus:outline-none focus:opacity-80"
            href="/"
          >
            Articon AI
          </Link>
        </div>
        <div className="sm:order-3 flex items-center gap-x-2">
          <button
            type="button"
            className="sm:hidden hs-collapse-toggle relative size-7 flex justify-center items-center gap-x-2 rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-transparent dark:border-neutral-700 dark:text-white dark:hover:bg-white/10 dark:focus:bg-white/10"
            id="hs-navbar-alignment-collapse"
            aria-expanded="false"
            aria-controls="hs-navbar-alignment"
            aria-label="Toggle navigation"
            data-hs-collapse="#hs-navbar-alignment"
          >
            <svg
              className="hs-collapse-open:hidden shrink-0 size-4"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" x2="21" y1="6" y2="6" />
              <line x1="3" x2="21" y1="12" y2="12" />
              <line x1="3" x2="21" y1="18" y2="18" />
            </svg>
            <svg
              className="hs-collapse-open:block hidden shrink-0 size-4"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <span className="sr-only">Toggle</span>
          </button>
          <SignedOut>
            <button
              type="button"
              className="py-2 px-6 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
              onClick={() => router.push("/sign-in")}
            >
              Login <LogIn className="size-4" />
            </button>
          </SignedOut>
          <div className="max-xs:hidden flex items-center gap-3 max-[910px]:mt-3">
            <SignedIn>
              <Button
                onClick={() => router.push("/dashboard/playground")}
                size={"sm"}
              >
                Playground <IconSandbox className="size-4 ml-2" />
              </Button>
              <Button
                onClick={() => router.push("/dashboard/collection")}
                size={"sm"}
                title="Collection"
              >
                <IconLayoutCollage className="size-4 " />
              </Button>
              <UserButton />
            </SignedIn>
          </div>
          <div className="xs:hidden flex items-center">
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </div>
        <div
          id="hs-navbar-alignment"
          className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow sm:grow-0 sm:basis-auto sm:block sm:order-2"
          aria-labelledby="hs-navbar-alignment-collapse"
        >
          <div className="flex flex-col gap-5 mt-5 sm:flex-row sm:items-center sm:mt-0 sm:ps-5 mr-5">
            <a
              className="font-medium  text-white focus:outline-none"
              href="#Advantage"
              aria-current="page"
            >
              Advantage
            </a>
            <a
              className="font-medium text-white hover:text-gray-400 focus:outline-none focus:text-gray-400 dark:text-neutral-400 dark:hover:text-neutral-500 dark:focus:text-neutral-500"
              href="#Included"
            >
              Included
            </a>
            <a
              className="font-medium text-white hover:text-gray-400 focus:outline-none focus:text-gray-400 dark:text-neutral-400 dark:hover:text-neutral-500 dark:focus:text-neutral-500"
              href="#Showcase"
            >
              Showcase
            </a>
            <a
              className="font-medium text-white hover:text-gray-400 focus:outline-none focus:text-gray-400 dark:text-neutral-400 dark:hover:text-neutral-500 dark:focus:text-neutral-500"
              href="#Pricing"
            >
              Pricing
            </a>
            <SignedIn>
              <ActivateLicenseModal />
            </SignedIn>
            <div className="xs:hidden">
              <SignedIn>
                <div className="flex gap-3">
                  <Button
                    onClick={() => router.push("/dashboard/playground")}
                    size={"sm"}
                  >
                    Playground <IconSandbox className="size-4 ml-2" />
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/collection")}
                    size={"sm"}
                    title="Collection"
                  >
                    <IconLayoutCollage className="size-4 " />
                  </Button>
                </div>
              </SignedIn>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
