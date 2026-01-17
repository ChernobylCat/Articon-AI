import React from "react";

const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-red-500 via-purple-400 to-blue-500 rounded-xl">
      <div className="max-w-[85rem] px-4 py-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid justify-center md:grid-cols-2 md:justify-between md:items-center gap-2">
          <div className="text-center md:text-start">
            <p className="text-xs text-white/80 uppercase tracking-wider">
              Preview of Preline
            </p>
            <p className="mt-1 text-white font-medium">
              Sign up to get unlimited updates. No credit card required.
            </p>
          </div>

          <div className="mt-3 text-center md:text-start md:flex md:justify-end md:items-center">
            <a
              className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-full border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
              href="#"
            >
              Sign up free
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
