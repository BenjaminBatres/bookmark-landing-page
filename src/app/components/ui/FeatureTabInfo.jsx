import Image from "next/image";
import React from "react";

export default function FeatureTabInfo({ title, description, image }) {
  return (
    <div className="flex flex-col tablet:flex-row items-center gap-20 relative">
      <div className="flex-1/2">
        <Image src={image} alt={title + " illustration"} className="w-full" />
      </div>

      <div className="flex-1/2 ">
        <h3 className="text-center tablet:text-left text-2xl font-semibold text-Blue-950 mb-4">
          {title}
        </h3>
        <p className="text-center tablet:text-left max-w-110 text-gray-500 font-medium text-lg mb-10">
          {description}
        </p>
        <button className="hidden tablet:block bg-Blue-600 text-white px-6 py-4 rounded-md active:translate-y-1">
          More info
        </button>
      </div>
    </div>
  );
}
