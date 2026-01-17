"use client";

import Image from "next/image";
import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { addWaitingList } from "@/api/waitingListQuery";
import toast from "react-hot-toast";
import { ShootingStars } from "../ui/shooting-stars";
import { StarsBackground } from "../ui/stars-background";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Button } from "../ui/button";

export const waitingListFormSchema = z.object({
  fullname: z.string(),
  email: z.string(),
});

const Glow = ({ delay }: { delay: number }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 0.3,
      }}
      exit={{
        opacity: 0,
      }}
      className="absolute w-full  left-1/2 -translate-x-1/2 z-10 min-h-screen  bg-white blur-[2px] shadow-2xl  bg-opacity-20"
    />
  );
};

const WaitingPage = () => {
  const [toggle, setToggle] = useState(false);
  const [showStars, setShowStars] = useState(false);

  const waitingListForm = useForm<z.infer<typeof waitingListFormSchema>>({
    resolver: zodResolver(waitingListFormSchema),
    defaultValues: {
      fullname: "",
      email: "",
    },
  });

  const handleOnSubmit = (values: z.infer<typeof waitingListFormSchema>) => {
    setToggle(true);
    const payload = {
      data: {
        ...values,
      },
    };
    addWaitingList(payload)
      .then(() => {
        toast("Welcome Aboard!", {
          icon: "👏",
        });
      })
      .catch((err) => {
        toast.error("Failed to add waitlist!");
      })
      .finally(() => {
        waitingListForm.reset();
        setToggle(false);
        setShowStars(true);
      });
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {toggle && <Glow delay={0.3} />}
      </AnimatePresence>
      <main className="z-10 relative min-h-screen max-w-3xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center sm:items-center mx-auto size-full before:absolute before:top-0 before:start-1/2 before:bg-[url('https://preline.co/assets/svg/examples-dark/squared-bg-element.svg')] before:bg-no-repeat before:bg-top before:size-full before:-z-[1] before:transform before:-translate-x-1/2">
        <div className="text-center py-8 px-4 sm:px-6 lg:px-8">
          <Image
            src={"/img/logo/Croissant.svg"}
            width={100}
            height={100}
            alt="Croissant logo"
            className="mx-auto mb-4 sm:mb-8 h-auto"
          />
          <h1 className="text-2xl text-white sm:text-4xl">
            Get notified when we launch
          </h1>
          <h2 className="mt-1 sm:mt-3 text-4xl font-bold text-white sm:text-6xl">
            <span className="bg-clip-text bg-gradient-to-tr from-blue-600 to-purple-400 text-transparent">
              Articon AI
            </span>
          </h2>

          <form onSubmit={waitingListForm.handleSubmit(handleOnSubmit)}>
            <div className="mt-8 space-y-4">
              <div>
                <label
                  htmlFor="hs-cover-with-gradient-form-name-1"
                  className="sr-only"
                >
                  Full name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="hs-cover-with-gradient-form-name-1"
                    className="py-3 ps-11 pe-4 block w-full bg-white/10 border-white/20 text-white placeholder:text-white rounded-lg text-sm focus:border-white/30 focus:ring-white/30 sm:p-4 sm:ps-11"
                    placeholder="Full name"
                    {...waitingListForm.register("fullname")}
                  />
                  <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-4">
                    <svg
                      className="shrink-0 size-4 text-gray-400 dark:text-neutral-500"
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
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="hs-cover-with-gradient-form-email-1"
                  className="sr-only"
                >
                  Email address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="hs-cover-with-gradient-form-email-1"
                    className="py-3 ps-11 pe-4 block w-full bg-white/10 border-white/20 text-white placeholder:text-white rounded-lg text-sm focus:border-white/30 focus:ring-white/30 sm:p-4 sm:ps-11"
                    placeholder="Email address"
                    {...waitingListForm.register("email")}
                  />
                  <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-4">
                    <svg
                      className="shrink-0 size-4 text-gray-400 dark:text-neutral-500"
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
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="grid">
                <button
                  type="submit"
                  className="sm:p-4 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-white/10 text-white hover:bg-white/20 focus:outline-none focus:bg-white/20 disabled:opacity-50 disabled:pointer-events-none"
                >
                  Join the waitlist
                  <svg
                    className="shrink-0 size-4"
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>

      {showStars && (
        <>
          <ShootingStars />
          <StarsBackground />
        </>
      )}

      <footer className="absolute bottom-0 inset-x-0 text-center py-5">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-white/50">
            © 2024 Articon-AI. A product of{" "}
            <a
              className="text-white font-medium hover:text-white/80 focus:outline-none focus:text-white/80"
              href="../index.html"
            >
              Artisan Blue Ocean
            </a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default WaitingPage;
