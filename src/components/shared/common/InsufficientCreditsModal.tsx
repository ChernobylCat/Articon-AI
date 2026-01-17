"use client";

import { useRouter } from "next/navigation";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";

export const InsufficientCreditsModal = () => {
  const { userId: clerkUserId } = useAuth();
  const router = useRouter();

  const LEMON_PAYMENT_SHARED_URL = `https://articon-ai.lemonsqueezy.com/buy/88c7c1d9-9479-49b9-9cbd-e681581734a8?media=0&desc=0&discount=0&checkout[custom][user_id]=${clerkUserId}`;

  return (
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="p-24-bold text-dark-600">
            Oops.... Looks like you&#39;ve run out of free credits!
          </AlertDialogTitle>

          <AlertDialogDescription className="p-16-regular py-3">
            No worries, though - you can keep enjoying our services by grabbing
            more credits.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="button w-full text-dark-400"
            onClick={() => router.push("/dashboard/playground")}
          >
            No, Cancel
          </AlertDialogCancel>
          <Link href={LEMON_PAYMENT_SHARED_URL} target="_blank">
            <AlertDialogAction className="button w-full">
              Yes, Proceed
            </AlertDialogAction>
          </Link>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
