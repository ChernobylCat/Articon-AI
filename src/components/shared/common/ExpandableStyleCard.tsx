"use client";
import Image from "next/image";
import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { Button } from "@/components/ui/button";
import { CircleCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ExpandableStyleCardProps = {
  setDesignStyle: React.Dispatch<any>;
  selectedDesignStyle: string;
};

const ExpandableStyleCard = ({
  setDesignStyle,
  selectedDesignStyle,
}: ExpandableStyleCardProps) => {
  const [active, setActive] = useState<(typeof cards)[number] | boolean | null>(
    null
  );
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(false);
      }
    }

    if (active && typeof active === "object") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && typeof active === "object" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 h-full w-full z-10"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active && typeof active === "object" ? (
          <div className="fixed inset-0 grid place-items-center z-[100]">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
                transition: {
                  duration: 0.05,
                },
              }}
              className="flex absolute top-2 right-2 lg:hidden items-center justify-center bg-white rounded-full h-6 w-6"
              onClick={() => setActive(null)}
            >
              <CloseIcon />
            </motion.button>
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="w-auto md:h-fit md:max-h-[90%]  flex flex-col bg-white dark:bg-neutral-900 rounded-[24px] overflow-hidden"
            >
              <motion.div layoutId={`image-${active.title}-${id}`}>
                <Image
                  priority
                  width={300}
                  height={300}
                  src={active.src}
                  alt={active.title}
                  className="w-full h-80 lg:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-contain object-top"
                />
              </motion.div>

              <div>
                <div className="flex justify-between items-center p-4">
                  <div className="">
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="font-medium text-neutral-700 dark:text-neutral-200 text-base"
                    >
                      {active.title}
                    </motion.h3>
                    {/* <motion.p
                      layoutId={`description-${active.description}-${id}`}
                      className="text-neutral-600 dark:text-neutral-400 text-base"
                    >
                      {active.description}
                    </motion.p> */}
                  </div>

                  {/* <motion.a
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    href={active.ctaLink}
                    target="_blank"
                    className="px-4 py-3 text-sm rounded-[8px] font-bold border text-black : "
                  >
                    {active.ctaText}
                  </motion.a> */}
                  <Button
                    type="button"
                    onClick={() => {
                      setActive(null);
                      setDesignStyle(active.title);
                    }}
                  >
                    {active.ctaText}
                  </Button>
                </div>
                {/* <div className="pt-4 relative px-4">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-neutral-600 text-xs md:text-sm lg:text-base h-40 md:h-fit pb-10 flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400 [mask:linear-gradient(to_bottom,white,white,transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                  >
                    {typeof active.content === "function"
                      ? active.content()
                      : active.content}
                  </motion.div>
                </div> */}
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
      <ul className="max-w-2xl mx-auto w-full items-start grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {cards.map((card, index) => (
          <motion.div
            layoutId={`card-${card.title}-${id}`}
            key={card.title}
            onClick={() => {
              setActive(card);
            }}
            className={cn(
              "p-4 flex flex-col hover:bg-neutral-200 rounded-xl cursor-pointer",
              {
                "bg-black hover:bg-neutral-800":
                  selectedDesignStyle === card.title,
              }
            )}
          >
            <div className="flex gap-4 flex-col w-full">
              <motion.div layoutId={`image-${card.title}-${id}`}>
                <Image
                  width={300}
                  height={300}
                  src={card.src}
                  alt={card.title}
                  className="w-full rounded-lg object-cover object-top"
                />
              </motion.div>
              <div className="flex justify-center items-center flex-col">
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className={cn(
                    "font-medium text-neutral-800 dark:text-neutral-200 text-center text-base ",
                    {
                      "text-white ": selectedDesignStyle === card.title,
                    }
                  )}
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${card.description}-${id}`}
                  className="text-neutral-600 dark:text-neutral-400 text-center md:text-left text-base"
                >
                  {/* {card.description} */}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </ul>
    </>
  );
};

const CloseIcon = () => {
  return (
    <motion.svg
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.05,
        },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};

const cards = [
  {
    description: "",
    title: "3D Animated",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/3D+Animated.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Anime",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Anime+Style.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Clay",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Clay+Style+2.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Chalklike",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Chalk+With+Additional+Powdered%2C+Grainy+and+Polished+Surfaces.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Cartoon",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Cartoon%2C+Outlined%2C+Colorful+Accent+BG.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Comic Book",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Comic+Book%2C+Outlined%2C+Grainy%2C+Hand-Drawen%2C+Polished.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Dark Fantasy",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Dark+Fantasy%2C+Dark+Accent+BG.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Gothic",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Gothic%2C+Dark+Mysterious.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Medieval Fantasy",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Medieval+Fantasy+Dark+Accent.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Noir",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Noir.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Pixelated",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Pixelated.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Play Clay",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Play+Clay.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Poster",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Poster%2C+Outlined.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Steampunk",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Steampunk.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  {
    description: "",
    title: "Sticker",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Sticker.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },

  {
    description: "",
    title: "Vintage",
    src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/design-style-images/Vintage.png",
    ctaText: "Pick This Style!",
    ctaLink: "https://ui.aceternity.com/templates",
    content: () => {
      return <></>;
    },
  },
  // {
  //   description: "",
  //   title: "Watercolor",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "Impressionist",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "Abstract",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "1920s Art Deco",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "1960s Psychedelic",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },

  // {
  //   description: "",
  //   title: "Flat Design",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "Line Art",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "Monochrome",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "Dreamlike",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
  // {
  //   description: "",
  //   title: "Dali-esque",
  //   src: "https://articon-ai.s3.ap-southeast-2.amazonaws.com/showcased/img-aaxwodQRS0ss7LtDY9tkTuzw.png",
  //   ctaText: "Pick This Style!",
  //   ctaLink: "https://ui.aceternity.com/templates",
  //   content: () => {
  //     return <></>;
  //   },
  // },
];

export default ExpandableStyleCard;
