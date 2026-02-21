import React from "react";
import FeaturesTab from "./ui/FeaturesTab";

export default function Features() {
  return (
    <section id="features" className="py-10 px-6 relative ">
      <div className="max-w-360 mx-auto">
        <div className="flex flex-col items-center gap-6">
          <h2 className="text-3xl font-bold">Features</h2>
          <p className="text-center text-gray-500 font-medium text-lg  max-w-lg mb-10">
            Our aim is to make it quick and easy for you to access your
            favourite websites. Your bookmarks sync between your devices so you
            can access them on the go.
          </p>
        </div>
        <FeaturesTab />
        <div className="absolute h-40 xs:h-60 sm:h-70 tablet:h-90 lg:h-95 xl:h-100 w-[85%] tablet:w-[40%] xl:w-[45%] bg-Blue-600 left-0  top-[50%] sm:top-[48%] tablet:top-[50%] rounded-r-full -z-10"></div>
      </div>
    </section>
  );
}
