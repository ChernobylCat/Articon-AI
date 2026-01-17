import React from "react";

const Included = () => {
  return (
    <div id="Included" className="flex justify-center px-12 mt-12">
      <div className="w-[1015px]">
        <h1 className="font-semibold italic">What’s Included in Our App</h1>
        <div className="grid max-xs:grid-cols-1 grid-cols-2 text-white gap-4 mt-4 ">
          <div className="bg-black p-12 rounded-[24px]">
            <h2 className="font-semibold italic text-[21px]">
              Collection Management
            </h2>
            <p>
              All your generated icons are securely stored in the cloud,
              eliminating the hassle of manual collection management.
            </p>
          </div>
          <div className="bg-black p-12 rounded-[24px]">
            <h2 className="font-semibold italic text-[21px]">
              Extensive Customization
            </h2>
            <p>
              Explore a wide range of presets to create diverse icons that
              perfectly match your vision.
            </p>
          </div>
          <div className="bg-black p-12 rounded-[24px]">
            <h2 className="font-semibold italic text-[21px]">
              High-Resolution Quality
            </h2>
            <p>
              Receive icons in crisp up-to 1024x1792 resolution, ideal for
              detailed editing in your preferred image editor.
            </p>
          </div>
          <div className="bg-black p-12 rounded-[24px]">
            <h2 className="font-semibold italic text-[21px]">
              Cost-Effective Solutions
            </h2>
            <p>
              Benefit from our competitive pricing, offering more credits than
              other services, so you get greater value without overpaying.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Included;
