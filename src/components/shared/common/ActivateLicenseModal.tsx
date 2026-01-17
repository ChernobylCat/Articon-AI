"use client";

import React, { useEffect, useState } from "react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import toast from "react-hot-toast";
import { IconKeyFilled } from "@tabler/icons-react";
import { trpc } from "@/server/client";
import { useUser } from "@clerk/nextjs";

const formSchema = z.object({
  license: z
    .string()
    .min(36, {
      message: "Please input a valid License Key.",
    })
    .max(36, {
      message: "Please input a valid License Key.",
    }),
});

const ActivateLicenseModal = () => {
  const { user } = useUser();
  const userCredit = trpc.mainRoutes.users.getUserCredit.useQuery({
    clerkUserId: user?.id!,
  });
  const { mutate, data, isSuccess, error, isPending } =
    trpc.mainRoutes.payment.activateLicense.useMutation({
      onSettled: () => {
        userCredit.refetch();
      },
    });
  const [activateCompleted, setActivateCompleted] = useState(false);

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      license: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    mutate({
      key: values.license,
      instance: user?.id!,
      clerkId: user?.id!,
    });
  }

  useEffect(() => {
    if (isSuccess) {
      if (data.activationDetail.error !== null) {
        console.log("THE Data After isSuccess but err: ", data);
        toast.error(data.activationDetail.error, {
          style: {
            maxWidth: "800px",
          },
        });
      } else if (data.activationDetail.error === null) {
        toast.success("License Activated Successfully");
        setActivateCompleted(true);
        form.reset();
      } else {
        console.log("Error Log: ", data, data.activationDetail, error);
        toast.error("Something went wrong");
      }
    }
  }, [form, error, isSuccess, data]);

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Badge className="bg-yellow-500 hover:bg-yellow-400 text-black cursor-pointer max-xs:hidden">
          Activate Your License Here
        </Badge>
        <div className="p-2 bg-black text-white rounded-md xs:hidden">
          <IconKeyFilled className="size-3" />
        </div>
      </AlertDialogTrigger>
      <Form {...form}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>License Activation</AlertDialogTitle>
            <AlertDialogDescription>
              Your license key will be activated for your current logged-in
              account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="license"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>License Key</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Type or paste your 36-digit license key in the input above
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-5 justify-end mt-12 items-center">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                {activateCompleted ? (
                  <AlertDialogCancel
                    onClick={() => setActivateCompleted(false)}
                    className="bg-green-500 hover:bg-green-400 font-semibold"
                  >
                    Complete
                  </AlertDialogCancel>
                ) : (
                  <Button disabled={isPending} type="submit">
                    Activate
                  </Button>
                )}
              </div>
            </form>
          </div>
        </AlertDialogContent>
      </Form>
    </AlertDialog>
  );
};

export default ActivateLicenseModal;
