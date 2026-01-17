import Image from "next/image";
import React from "react";

const DalleDescription = () => {
  return (
    <div className="flex max-[1200px]:flex-col max-xs:mt-8 mt-14 justify-center items-center min-[1200px]:gap-[130px] min-xs:px-24 max-xs:px-7 max-[545px]:px-14 max-[1200px]:px-24">
      <div className="max-[1200px]:w-full flex items-center justify-center bg-black rounded-[24px]">
        <Image
          className="rounded-[24px] max-[1200px]:hidden"
          src={"/img/logo/dalle-logo.webp"}
          alt="dall-e"
          width={190}
          height={190}
        />
      </div>

      <div className="flex flex-col gap-4 min-[1200px]:w-[700px]">
        <div className="flex gap-4 items-center min-[1200px]:hidden ">
          <Image
            className="rounded-[24px]"
            src={"/img/logo/dalle-logo.webp"}
            alt="dall-e"
            width={80}
            height={80}
          />
          <p className="min-[950px]:text-[21px] max-[950px]:text-[16px] max-xs:text-[14px] font-medium italic">
            Articon AI leverages the cutting-edge capabilities of OpenAI DALL-E,
            bringing advanced AI-driven design to your fingertips.
          </p>
        </div>

        <p className="text-[21px] font-medium italic max-[1200px]:hidden">
          Articon AI leverages the cutting-edge capabilities of OpenAI DALL-E,{" "}
          <br />
          bringing advanced AI-driven design to your fingertips.
        </p>
        <p className="max-xs:mt-3 max-[950px]:text-[14px]">
          OpenAI DALL-E 3 is a state-of-the-art AI model designed to generate
          high-quality images from textual descriptions. By leveraging deep
          learning techniques, DALL-E 3 interprets your prompts and creates
          detailed visuals that align with your specifications. It’s like having
          an advanced AI-powered design engine that can produce custom graphics
          tailored to your exact needs, all with remarkable speed and accuracy.
        </p>
      </div>
    </div>
  );
};

export default DalleDescription;
