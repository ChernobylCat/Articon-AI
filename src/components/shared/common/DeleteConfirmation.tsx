"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { trpc } from "@/server/client";
import { GetUserCollectionOutput } from "@/server/routers/users";
import { useUser } from "@clerk/nextjs";
import { IconTrash } from "@tabler/icons-react";
import mongoose from "mongoose";
import { usePathname } from "next/navigation";
import React from "react";

const DeleteConfirmation = ({ imageId }: { imageId: string }) => {
  const { user } = useUser();
  const pathname = usePathname();

  const getUserCollection = trpc.mainRoutes.users.getUserCollection.useQuery({
    clerkUserId: user?.id!,
  });

  const { mutate } = trpc.mainRoutes.images.deleteImageById.useMutation({
    onSettled: () => {
      getUserCollection.refetch();
    },
  });

  const handleOnDelete = async (imageId: string, pathname: string) => {
    mutate({
      imageId,
      pathname,
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          size={"sm"}
          title="Delete image"
          className="rounded-none rounded-e-full hover:bg-red-500"
        >
          <IconTrash />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            image.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => handleOnDelete(imageId, pathname)}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteConfirmation;
