"use client";

import React from "react";
import { IconListDetails } from "@tabler/icons-react";

const ChangeLogPage = () => {
  return (
    <div className="p-6">
      <div className="text-center bg-[#1A1A1A] mx-6 rounded-lg p-6">
        <h1 className="text-white text-2xl font-semibold">What&apos;s new?</h1>
        <p className="text-white text-sm">Changelog</p>
      </div>
      <div className="grid grid-cols-2 p-6">
        <div className="p-6 bg-[#1A1A1A] rounded-xl">
          <div className="flex gap-4 items-center">
            <div
              style={{
                backgroundImage:
                  "linear-gradient( 113.9deg,  rgba(241,106,56,1) 13%, rgba(213,32,39,1) 48.8%, rgba(170,65,39,1) 85.9% )",
              }}
              className="p-4  rounded-lg"
            >
              <IconListDetails className="text-white" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">v1.0</p>
              <p className="text-white">September 19, 2024</p>
            </div>
          </div>
          <div className="p-6 bg-[#242424] mt-3 rounded-xl">
            <p className="text-white">First Release!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeLogPage;
