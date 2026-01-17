"use client";

import React, { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import HoverInfoCard from "@/components/shared/common/HoverInfoCard";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { cn, estimatedCost, HumanizeSlug } from "@/lib/utils";
import ExpandableStyleCard from "@/components/shared/common/ExpandableStyleCard";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  CircleCheck,
  Circle,
  WandSparkles,
  Info,
  CircleHelp,
} from "lucide-react";
import { IconLock, IconLockOpen2 } from "@tabler/icons-react";
import { trpc } from "@/server/client";
import { useUser } from "@clerk/nextjs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { default as hot_toast } from "react-hot-toast";
import { InsufficientCreditsModal } from "@/components/shared/common/InsufficientCreditsModal";
import GridLoading from "@/components/shared/common/GridLoading";

const formSchema = z.object({
  prompt: z
    .string({
      required_error: "Prompt is Required!",
    })
    .min(12, "Prompt must contain at least 12 character(s)")
    .max(128),
  n: z.string().min(1).max(5),
  model: z.union([z.literal("dall-e-2"), z.literal("dall-e-3")]),
  image_quality: z.union([
    z.literal("standard"),
    z.literal("hd"),
    z.undefined(),
  ]),
  image_resolution: z.union([
    z.literal("256x256"),
    z.literal("512x512"),
    z.literal("1024x1024"),
    z.literal("1792x1024"),
    z.literal("1024x1792"),
    z.undefined(),
  ]),
});

const PlaygroundPage = () => {
  const { user } = useUser();
  const [prompt, setPrompt] = useState<String>("");

  const {
    data: userCredit,
    isFetched: isUserCreditFetched,
    refetch: refetchUserCredit,
  } = trpc.mainRoutes.users.getUserCredit.useQuery({
    clerkUserId: user?.id!,
  });

  const { mutate, data, isSuccess, error, isPending } =
    trpc.mainRoutes.generation.doGenerateImage.useMutation({
      onSettled: () => refetchUserCredit(),
    });

  // Setup Style Screen
  const [styleScreen, setStyleScreen] = useState<
    "design-style" | "color-scheme" | "background-color"
  >("design-style");

  // Setup Color Switch
  const [colorSchemeScreen, setColorSchemeScreen] = useState<
    "predefined" | "hex-code"
  >("predefined");

  // Set Selected Design Style
  const [designStyle, setDesignStyle] = useState("");

  // Define Color Scheme
  const [predefinedColor, setPredefinedColor] = useState("Colorful");
  const [hexColor, setHexColor] = useState("");

  // Define Background Color
  const [predefinedBgColor, setPredefinedBgColor] = useState("Colorful");
  const [bgHexColor, setBgHexColor] = useState("");

  const [stepOne, setStepOne] = useState(false);
  const [stepTwo, setStepTwo] = useState(false);
  const [submitBtnLocked, setSubmitBtnLocked] = useState(true);

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      prompt: "",
      n: "1",
      model: undefined,
      image_quality: undefined,
      image_resolution: undefined,
    },
  });

  const [w_model, w_image_quality, w_image_resolution, w_n, w_prompt] =
    form.watch(["model", "image_quality", "image_resolution", "n", "prompt"]);

  const renderCost = estimatedCost(
    w_model,
    w_image_quality,
    w_image_resolution,
    w_n
  );

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    if (
      (isUserCreditFetched && userCredit < Math.abs(renderCost)) ||
      (isUserCreditFetched && userCredit <= 0)
    ) {
      return <InsufficientCreditsModal />;
    }

    if (!designStyle || designStyle === "") {
      hot_toast.error("Design Style is required.");
      return;
    }

    const creditFee = estimatedCost(
      values.model,
      values.image_quality,
      values.image_resolution,
      values.n
    );

    const payload = {
      clerkUserId: user?.id!,
      prompt: values.prompt,
      model: values.model,
      quality: values.image_quality,
      resolution: values.image_resolution,
      n: Number(values.n),
      designStyle: designStyle,
      colorScheme: predefinedColor,
      bgColor: predefinedBgColor,
      creditFee,
    };

    mutate({ ...payload });
  }

  useEffect(() => {
    if (w_model === "dall-e-2") {
      form.setValue("image_quality", "hd");
      form.setValue("image_resolution", "1024x1024");
    }

    if (
      w_prompt !== "" &&
      w_prompt.length >= 12 &&
      w_model &&
      w_image_quality &&
      w_image_resolution
    ) {
      setStepOne(true);
    } else {
      setStepOne(false);
    }
  }, [form, w_model, w_image_quality, w_image_resolution, w_prompt]);

  useEffect(() => {
    if (designStyle !== "") {
      setStepTwo(true);
    } else {
      setStepTwo(false);
    }
  }, [designStyle, predefinedColor, hexColor, predefinedBgColor, bgHexColor]);

  const toastImageCreated = () => {
    hot_toast.success("Image Generated Successfully.");
  };

  const toastImageAddedToCollection = () => {
    hot_toast.success("Image Added to Collection.");
  };

  useEffect(() => {
    if (isSuccess) {
      toastImageCreated();
      toastImageAddedToCollection();
    }
  }, [isSuccess]);

  useEffect(() => {
    if (error) {
      hot_toast.error(error.message);
      console.error(error);
    }
  }, [error]);

  return (
    <>
      {/* Open a Modal if User Running Out Credits */}
      {(isUserCreditFetched && userCredit < Math.abs(renderCost)) ||
        (isUserCreditFetched && userCredit <= 0 && (
          <InsufficientCreditsModal />
        ))}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-4 p-6 max-xs:p-2">
            <div className="h-[100%] sm:col-span-1 md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-1 mb-2 min-[820px]:mt-6 lg:mt-0">
                {!stepOne ? (
                  <Circle className="size-4 " />
                ) : (
                  <CircleCheck className="size-4 " />
                )}
                <Label htmlFor="option-one">
                  <strong>Step 1</strong>: Define Prompt Wisely & Setting up
                  Model
                </Label>
              </div>
              <div className="border p-8 max-xs:p-3 rounded-sm h-full w-full space-y-4">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <div className="flex gap-1">
                        <div className="flex w-full justify-between items-center">
                          <div className="flex flex-col">
                            <div className="flex gap-2">
                              <FormLabel>Describe Prompt</FormLabel>
                              <HoverInfoCard
                                renderfield={
                                  <p>
                                    Try be more specific when typing the prompt
                                  </p>
                                }
                              />
                            </div>
                            <FormDescription>
                              Tip: No need to mention
                              &quot;icon&quot;—we&apos;ve got you covered! 😉
                            </FormDescription>
                          </div>

                          {/* <Button
                            variant={"outline"}
                            className="rounded-full px-3"
                            title="Revised your prompt"
                            type="button"
                          >
                            <WandSparkles className="size-4" />
                          </Button> */}
                        </div>
                      </div>
                      <FormControl
                        onKeyUp={(e: any) => setPrompt(e.target.value)}
                      >
                        <Textarea
                          placeholder="A bowl overflowing with warm, freshly baked croissants..."
                          minLength={12}
                          maxLength={128}
                          style={{ resize: "none" }}
                          {...field}
                        />
                      </FormControl>
                      <div className="flex justify-between">
                        {/* <FormDescription className="flex gap-2">
                          You can revise your prompt using this{" "}
                          <WandSparkles className="size-4" /> for better result
                          and it&apos;s free
                        </FormDescription> */}
                        <div></div>
                        <FormDescription>
                          <span
                            className={cn("font-semibold", {
                              "text-red-500": prompt.length < 12,
                            })}
                          >
                            {prompt.length}
                          </span>
                          /128
                        </FormDescription>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="model"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Generation Model</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a generation model" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="dall-e-2">Dall-E 2</SelectItem>
                          <SelectItem value="dall-e-3">Dall-E 3</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        For the best results, we recommend using{" "}
                        <b>DALL-E 3.</b>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="image_quality"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Image Quality</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                        disabled={!form.getValues().model}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a image quality" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {form.getValues().model === "dall-e-2" && (
                            <SelectItem value="hd">HD</SelectItem>
                          )}
                          {form.getValues().model === "dall-e-3" && (
                            <>
                              <SelectItem value="standard">Standard</SelectItem>
                              <SelectItem value="hd">HD</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        <b>HD</b> creates images with finer details and greater
                        consistency across the image.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="image_resolution"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Image Resolution</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                        disabled={!form.getValues().model}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a image resolution" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {form.getValues().model === "dall-e-2" && (
                            <SelectItem value="1024x1024">1024x1024</SelectItem>
                          )}
                          {form.getValues().model === "dall-e-3" && (
                            <>
                              <SelectItem value="1024x1024">
                                1024x1024
                              </SelectItem>
                              <SelectItem value="1792x1024">
                                1792x1024
                              </SelectItem>
                              <SelectItem value="1024x1792">
                                1024x1792
                              </SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex flex-col p-6 border rounded-sm mt-8">
                  <p className="font-semibold flex items-center">
                    Important Note <Info color="red" className="size-4 ml-2 " />
                  </p>
                  <p>
                    The number of credits required may vary depending on your
                    selected options.{" "}
                    <b>
                      The parameters you choose—Generation Model, Image Quality,
                      and Image Resolution—directly impact the credit cost.
                    </b>{" "}
                    Please review your selections carefully to ensure they align
                    with your needs and available credits.
                  </p>
                </div>
              </div>
            </div>

            <div className="h-[100%] sm:col-span-1 md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-1 mb-2 max-[820px]:mt-8 lg:mt-0">
                {!stepTwo ? (
                  <Circle className="size-4 " />
                ) : (
                  <CircleCheck className="size-4 " />
                )}
                <Label htmlFor="option-one">
                  <b>Step 2</b>: Choose Your Desired Style
                </Label>
              </div>
              <div className="border p-8 rounded-sm h-full">
                <div className="mb-2">
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium leading-none">
                      Pick your Design Style, Color Scheme, and Background Color
                      right here!
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Any <b>Default Color</b> will be set to <b>Colorful</b>
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-medium leading-none mt-3">
                      Here&apos;s What You Picked -
                    </h4>
                    <div className="flex gap-3">
                      <h4 className="text-sm font-bold">
                        Design Style:{" "}
                        <Badge>
                          {designStyle === "" ? "Empty" : designStyle}
                        </Badge>
                      </h4>
                      <h4 className="text-sm font-bold">
                        Color Scheme:{" "}
                        <Badge>
                          {predefinedColor
                            ? predefinedColor
                            : hexColor
                            ? hexColor
                            : "Default"}
                        </Badge>
                      </h4>
                      <h4 className="text-sm font-bold">
                        BG Color:{" "}
                        <Badge>
                          {predefinedBgColor
                            ? predefinedBgColor
                            : bgHexColor
                            ? bgHexColor
                            : "Default"}
                        </Badge>
                      </h4>
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex items-center justify-between space-x-4 text-sm overflow-x-auto">
                    <Button
                      variant={"outline"}
                      size={"sm"}
                      onClick={() => setStyleScreen("design-style")}
                      type="button"
                      className={cn({
                        "bg-black text-white": styleScreen === "design-style",
                      })}
                    >
                      Design Style
                      {designStyle !== "" ? (
                        <Badge variant="default" className="ml-2 bg-green-600">
                          Selected
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="ml-2">
                          Required
                        </Badge>
                      )}
                    </Button>
                    <Separator orientation="vertical" />
                    <Button
                      variant={"outline"}
                      size={"sm"}
                      onClick={() => setStyleScreen("color-scheme")}
                      type="button"
                      className={cn({
                        "bg-black text-white": styleScreen === "color-scheme",
                      })}
                    >
                      Color Scheme
                    </Button>
                    <Separator orientation="vertical" />
                    <Button
                      variant={"outline"}
                      size={"sm"}
                      onClick={() => setStyleScreen("background-color")}
                      type="button"
                      className={cn({
                        "bg-black text-white":
                          styleScreen === "background-color",
                      })}
                    >
                      Background Color
                    </Button>
                  </div>
                </div>
                {/* State Screen */}
                {styleScreen === "design-style" && (
                  <ScrollArea className="h-[60vh] flex gap-4 mt-5">
                    <p className="text-center text-sm mt-1 mb-3">
                      Please note that most of these generated images are
                      created using <b className="text-sm">DALL-E 3.</b>
                    </p>
                    <ExpandableStyleCard
                      setDesignStyle={setDesignStyle}
                      selectedDesignStyle={designStyle}
                    />
                    <p className="text-center mt-2 font-semibold">
                      More Design Styles Soon ~
                    </p>
                  </ScrollArea>
                )}

                {styleScreen === "color-scheme" && (
                  <>
                    <p className="font-semibold mt-8 mb-3">
                      You can choose from our Predefined Color Schemes or enter
                      a Standard Six-Digit Hex Code.
                    </p>
                    <RadioGroup
                      defaultValue={colorSchemeScreen}
                      onValueChange={(e: any) => setColorSchemeScreen(e)}
                      className="flex gap-4 my-5"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="predefined" id="r1" />
                        <Label htmlFor="r1">Predefined</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="hex-code" id="r2" />
                        <Label htmlFor="r2">Hex Code</Label>
                      </div>
                    </RadioGroup>

                    {colorSchemeScreen === "predefined" && (
                      <div className="flex flex-wrap gap-4">
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#1E201E");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#1E201E] rounded-[12px]"
                        >
                          {predefinedColor === "#1E201E" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#1E201E</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#FABC3F");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#FABC3F] rounded-[12px]"
                        >
                          {predefinedColor === "#FABC3F" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#FABC3F</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#973131");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#973131] rounded-[12px]"
                        >
                          {predefinedColor === "#973131" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#973131</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#27005D");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#27005D] rounded-[12px]"
                        >
                          {predefinedColor === "#27005D" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#27005D</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#9400FF");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#9400FF] rounded-[12px]"
                        >
                          {predefinedColor === "#9400FF" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#9400FF</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#7E2553");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#7E2553] rounded-[12px]"
                        >
                          {predefinedColor === "#7E2553" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#7E2553</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#522258");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#522258] rounded-[12px]"
                        >
                          {predefinedColor === "#522258" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#522258</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setHexColor("");
                            setPredefinedColor("#180161");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#180161] rounded-[12px]"
                        >
                          {predefinedColor === "#180161" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#180161</Badge>
                        </div>
                      </div>
                    )}

                    {colorSchemeScreen === "hex-code" && (
                      <>
                        <div className="my-6">
                          <p className="font-semibold">Hex Code</p>
                          <div className="flex items-center ">
                            <p className="border p-[0.45rem] rounded-s-md">#</p>
                            <Input
                              maxLength={6}
                              minLength={6}
                              placeholder="F5F55F"
                              value={hexColor}
                              className="rounded-none rounded-e-md"
                              onChange={(e: any) => {
                                setPredefinedColor("");
                                setHexColor(e.target.value);
                              }}
                            />
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Type or paste your Hex Code here
                          </p>
                        </div>
                        <p>
                          Plus, there’s a whole lot more colors waiting for you
                          here!{" "}
                          <a
                            target="_blank"
                            href="https://colorhunt.co"
                            className="underline font-semibold"
                          >
                            https://colorhunt.co
                          </a>
                        </p>
                      </>
                    )}
                  </>
                )}

                {styleScreen === "background-color" && (
                  <>
                    <p className="font-semibold mt-8 mb-3">
                      You can choose from our Predefined Background Color
                      Schemes or enter a Standard Six-Digit Hex Code.
                    </p>
                    <RadioGroup
                      defaultValue={colorSchemeScreen}
                      onValueChange={(e: any) => setColorSchemeScreen(e)}
                      className="flex gap-4 my-5"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="predefined" id="r1" />
                        <Label htmlFor="r1">Predefined</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="hex-code" id="r2" />
                        <Label htmlFor="r2">Hex Code</Label>
                      </div>
                    </RadioGroup>

                    {colorSchemeScreen === "predefined" && (
                      <div className="flex flex-wrap gap-4">
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#1E201E");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#1E201E] rounded-[12px]"
                        >
                          {predefinedBgColor === "#1E201E" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#1E201E</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#FABC3F");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#FABC3F] rounded-[12px]"
                        >
                          {predefinedBgColor === "#FABC3F" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#FABC3F</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#973131");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#973131] rounded-[12px]"
                        >
                          {predefinedBgColor === "#973131" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#973131</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#27005D");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#27005D] rounded-[12px]"
                        >
                          {predefinedBgColor === "#27005D" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#27005D</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#9400FF");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#9400FF] rounded-[12px]"
                        >
                          {predefinedBgColor === "#9400FF" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#9400FF</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#7E2553");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#7E2553] rounded-[12px]"
                        >
                          {predefinedBgColor === "#7E2553" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#7E2553</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#522258");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#522258] rounded-[12px]"
                        >
                          {predefinedBgColor === "#522258" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#522258</Badge>
                        </div>
                        <div
                          onClick={() => {
                            setBgHexColor("");
                            setPredefinedBgColor("#180161");
                          }}
                          className="shadow-sm flex flex-col hover:bg-opacity-85 transition ease-in-out delay-100 cursor-pointer items-center justify-center w-[120px] h-[120px]  font-semibold bg-[#180161] rounded-[12px]"
                        >
                          {predefinedBgColor === "#180161" && (
                            <CircleCheck className="text-green-400 mb-2" />
                          )}
                          <Badge variant={"secondary"}>#180161</Badge>
                        </div>
                      </div>
                    )}

                    {colorSchemeScreen === "hex-code" && (
                      <>
                        <div className="my-6">
                          <p className="font-semibold">Hex Code</p>
                          <div className="flex items-center ">
                            <p className="border p-[0.45rem] rounded-s-md">#</p>
                            <Input
                              maxLength={6}
                              minLength={6}
                              placeholder="F5F55F"
                              value={bgHexColor}
                              className="rounded-none rounded-e-md"
                              onChange={(e: any) => {
                                setPredefinedBgColor("");
                                setBgHexColor(e.target.value);
                              }}
                            />
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Type or paste your Hex Code here
                          </p>
                        </div>
                        <p>
                          Plus, there’s a whole lot more colors waiting for you
                          here!{" "}
                          <a
                            target="_blank"
                            href="https://colorhunt.co"
                            className="underline font-semibold"
                          >
                            https://colorhunt.co
                          </a>
                        </p>
                      </>
                    )}
                  </>
                )}
                {/* State Screen */}
              </div>
            </div>

            <div className="h-[100%] sm:col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-1">
              <div className="flex items-center space-x-1 mb-2 max-[820px]:mt-20 xl:mt-0">
                <CircleHelp className="size-4 " />
                <Label htmlFor="option-one">
                  <strong>Step 3</strong>: Wrap it up
                </Label>
              </div>
              <div className="border p-8 rounded-sm">
                <div className="flex flex-col gap-3">
                  <p className="font-semibold">
                    Here&apos;s a summary of your input
                  </p>
                  <p className="border w-full p-4 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                    Prompt:{" "}
                    <b>
                      {form.getValues().prompt
                        ? form.getValues().prompt
                        : "Empty"}
                    </b>
                  </p>
                  <div className="flex gap-3">
                    <p className="border w-full p-2 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                      Generation Model: <br />
                      <b>
                        {HumanizeSlug(
                          form.getValues().model
                            ? form.getValues().model
                            : "Empty"
                        )}
                      </b>
                    </p>
                    <p className="border w-full p-2 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                      Image Quality: <br />
                      <b>
                        {HumanizeSlug(
                          form.getValues().image_quality
                            ? form.getValues().image_quality
                            : "Empty"
                        )}
                      </b>
                    </p>
                    <p className="border w-full p-2 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                      Image Resolution: <br />
                      <b>
                        {form.getValues().image_resolution
                          ? form.getValues().image_resolution
                          : "Empty"}
                      </b>
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <p className="border w-full p-2 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                      Design Style: <br /> <b>{designStyle || "Empty"}</b>
                    </p>
                    <p className="border w-full p-2 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                      Color Scheme: <br />
                      <b>
                        {predefinedColor
                          ? predefinedColor
                          : hexColor
                          ? hexColor
                          : "Default"}
                      </b>
                    </p>
                    <p className="border w-full p-2 rounded-sm hover:bg-black hover:text-white transition ease-in delay-50">
                      Background Color: <br />
                      <b>
                        {predefinedBgColor
                          ? predefinedBgColor
                          : bgHexColor
                          ? bgHexColor
                          : "Default"}
                      </b>
                    </p>
                  </div>
                </div>

                <div className="mt-2">
                  <FormField
                    control={form.control}
                    name="n"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <div className="flex gap-1">
                          <div className="flex w-full justify-between items-center">
                            <FormLabel>
                              The number of images to generate.
                            </FormLabel>
                          </div>
                        </div>
                        <FormControl
                        // onKeyUp={(e: any) => setPrompt(e.target.value)}
                        >
                          <Input
                            {...field}
                            readOnly={form.getValues().model === "dall-e-3"}
                            disabled={form.getValues().model === "dall-e-3"}
                            value={field.value}
                            max={5}
                            min={1}
                            type="number"
                          />
                        </FormControl>
                        <FormDescription>
                          {form.getValues().model === "dall-e-3" &&
                            "Only supported for Dall-E 2"}
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-between items-center mt-3">
                  <p>
                    Estimated Cost: <b>{renderCost} Credits</b>
                  </p>
                  <div className="flex flex-col">
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setSubmitBtnLocked(!submitBtnLocked)}
                        className=""
                        variant={"outline"}
                        type={"button"}
                      >
                        {submitBtnLocked ? (
                          <IconLock className="size-4" />
                        ) : (
                          <IconLockOpen2 className="size-4" />
                        )}
                      </Button>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div>
                            <Button
                              disabled={submitBtnLocked || isPending}
                              type={"submit"}
                            >
                              Do the Magic
                              {isPending ? (
                                <div
                                  className="ml-2 animate-spin inline-block size-4 border-[3px] border-current border-t-transparent text-blue-600 rounded-full dark:text-blue-500"
                                  role="status"
                                  aria-label="loading"
                                >
                                  <span className="sr-only">Loading...</span>
                                </div>
                              ) : (
                                <WandSparkles className="size-4 ml-2" />
                              )}
                            </Button>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" sideOffset={5}>
                          Click the lock icon to enable this button <br /> This
                          safety feature helps prevent accidental clicks.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>
                </div>
                <Separator className="my-3" />
                {isPending ? (
                  <p className="mb-2">Please Wait.. Generating Result</p>
                ) : data ? (
                  <p>Generated Result</p>
                ) : (
                  <></>
                )}
                {isPending ? (
                  <GridLoading />
                ) : data ? (
                  <>
                    <Image
                      src={data && data[0]}
                      alt={data && data[0]}
                      width={300}
                      height={300}
                      className="rounded-sm mt-3"
                    />
                    <p className="mt-3 text-xs">
                      Note: Sometimes, the image still takes time to appear.
                    </p>
                  </>
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};

export default PlaygroundPage;
