import Image from "next/image";
import React from "react";

import BgDots from "../../assets/images/bg-dots.svg";   

export default function Extension({marginTop, height, name, version, image}) {
  return (
    <div className={`shadow-lg shadow-blue-400/10 rounded-lg`} style={{height: height, marginTop: marginTop}}>
      <div className="px-5 py-10 flex flex-col items-center">
        <Image src={image} alt={name} className="mb-6" />
        <h3 className="text-lg font-semibold text-Blue-950">Add to {name}</h3>
        <p className="text-sm text-gray-500">{version}</p>
      </div>
      <Image src={BgDots} alt="bg-dots" />
      <div className="px-5 py-6 ">
        <button className="bg-Blue-600 w-full text-white py-3 px-4 rounded-sm active:translate-y-1 hover:bg-Grey-50 hover:border border-Blue-600 hover:text-Blue-600 transition-colors duration-300">
          Add & Install Extension
        </button>
      </div>
    </div>
  );
}
