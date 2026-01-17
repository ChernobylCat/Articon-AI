import React from "react";

const Faq = () => {
  return (
    <div className="flex items-center justify-center px-12 mt-12">
      <div className="w-[1000px]">
        <div>
          <h1 className="font-semibold italic text-[21px]">FAQ</h1>
          <hr className="w-12 border border-black" />
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <p>
            <b>Can I get a refund?</b> - Yes, refunds are available for unused
            license key. Once license key have been activated, they are
            non-refundable.
          </p>
          <p>
            <b>Do we offer subscriptions?</b> - No, our service runs on a simple
            credit system, so you only pay for what you need.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Faq;
