import React from "react";
import { IconLoader } from "@tabler/icons-react";

const Advantages = () => {
  return (
    <div id="Advantage" className="flex justify-center gap-4 mt-14 px-12">
      <div className="max-[1000px]:hidden bg-flow bg-cover bg-center w-[200px] rounded-[24px]"></div>
      <div className="flex flex-col">
        <h1 className="font-semibold italic text-xl">
          The Advantage of Our Service
        </h1>
        <div className="flex flex-col gap-4 mt-4 text-white min-[1000px]:w-[800px] w-full">
          <div className="flex items-center gap-4 rounded-[24px] p-8 shadow-md bg-gradient-to-r from-[#16142A] to-[#4B4590]">
            <IconLoader size={50} />
            <div className="">
              <h2 className="font-semibold italic text-[18px]">
                Rapid Delivery
              </h2>
              <p>
                Get custom icons in under 60 seconds, saving you valuable time
                and accelerating your workflow.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-[24px] p-8 bg-gradient-to-r from-[#16142A] to-[#4B4590]">
            <IconLoader size={50} />
            <div className="">
              <h2 className="font-semibold italic text-[18px]">
                Effortless Color Harmony
              </h2>
              <p>
                Automatically generate color palettes that perfectly complement
                your brand, eliminating the guesswork.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-[24px] p-8 bg-gradient-to-r from-[#16142A] to-[#4B4590]">
            <IconLoader size={50} />
            <div className="">
              <h2 className="font-semibold italic text-[18px]">
                High-Definition Quality
              </h2>
              <p>
                Preview and download your icons in sharp HD, ensuring your
                visuals stand out.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-[24px] p-8 bg-gradient-to-r from-[#16142A] to-[#4B4590]">
            <IconLoader size={50} />
            <div className="">
              <h2 className="font-semibold italic text-[18px]">
                Diverse Icon Styles
              </h2>
              <p>
                Access a wide array of professionally crafted styles, empowering
                you to create designs that resonate with your audience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advantages;
