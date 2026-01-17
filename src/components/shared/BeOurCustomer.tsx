import React from "react";
import { IconBrandUnsplash } from "@tabler/icons-react";

const BeOurCustomer = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-center max-[680px]:mx-4  min-[680px]:mx-24 max-[970px]:mt-8">
        <div className="bg-fluid w-full flex items-center justify-center max-xs:h-[100px] max-[970px]:h-[150px] min-[970px]:h-[235px] rounded-[24px] brightness-50"></div>
        <p className="font-medium italic absolute text-white max-xs:px-12 max-xs:text-[12px] max-[970px]:text-[16px] max-[1280px]:text-[24px] min-[1280px]:text-[28px] text-center brightness-100 z-10">
          Consider us your digital assistant. Describe your icons, and we’ll
          <br className="max-xs:hidden" />
          generate them instantly, freeing designers to focus on creating
          <br className="max-xs:hidden" />
          exceptional experiences.
        </p>
      </div>
      <div className="flex items-center justify-center mt-2 gap-1 'max-[970px]:hidden'">
        <IconBrandUnsplash />
        <figcaption className="font-semibold max-[970px]:text-xs">
          Picture by{" "}
          <a
            className="underline"
            href="https://unsplash.com/@pawel_czerwinski?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"
          >
            Pawel Czerwinski
          </a>{" "}
          on{" "}
          <a
            className="underline"
            href="https://unsplash.com/photos/purple-and-white-abstract-painting-2CDRjyQw8aQ?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"
          >
            Unsplash
          </a>
        </figcaption>
      </div>
    </>
  );
};

export default BeOurCustomer;
