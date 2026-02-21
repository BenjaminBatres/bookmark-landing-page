import Image from "next/image";
import React from "react";
import Hero from "../assets/images/illustration-hero.svg";

export default function Landing() {
  return (
    <div className="py-25  tablet:pl-4">
      <div className="max-w-360 mx-auto flex flex-col-reverse tablet:flex-row gap-6 items-center relative">
        <div className="tablet:w-[45%] px-4">
          <h1 className="text-3xl lg:text-5xl font-semibold text-Blue-950 mb-6 text-center tablet:text-left">
            A Simple Bookmark <br /> Manager
          </h1>
          <p className="text-gray-500 font-medium mb-6 max-w-sm tableet:max-w-110 lg:text-lg text-center tablet:text-left">
            A clean and simple interface to organize your favourite websites.
            Open a new browser tab and see your sites load instantly. Try it for
            free.
          </p>
          <div className="flex justify-center tablet:justify-start gap-2 sm:gap-4">
            <button className="bg-Blue-600 text-sm sm:text-base text-white px-6 py-3 rounded-lg font-medium duration-300 transition-all active:translate-y-1 hover:border hover:bg-Grey-50 hover:border-Blue-600 hover:text-Blue-600">
              Get it on Chrome
            </button>
            <button className="bg-[#f1f1f1] text-sm sm:text-base shadow-md text-gray-700 px-6 py-3 rounded-lg font-medium duration-300 transition-all hover:bg-Grey-50 hover:border border-Blue-950 active:translate-y-1">
              Get it on Firefox
            </button>
          </div>
        </div>
        <div className="tablet:w-[55%]">
          <Image src={Hero} alt="Hero Illustration " />
          <div className="absolute tablet:bottom-0 right-0 -z-10 h-65 lg:h-80 rounded-l-full w-[75%] tablet:w-[45%] bg-Blue-600 hidden tablet:block"></div>
          <div className="tablet:hidden absolute top-10 xs:top-20 sm:top-30 right-0 -z-10 h-50 xs:h-75 rounded-l-full w-[75%] tablet:w-[45%] bg-Blue-600"></div>
        </div>
      </div>
    </div>
  );
}
