import Image from "next/image";
import React from "react";
import Chrome from "../assets/images/logo-chrome.svg";
import Firefox from "../assets/images/logo-firefox.svg";
import Opera from "../assets/images/logo-opera.svg";
import BgDots from "../assets/images/bg-dots.svg";
import Extension from "./ui/Extension";

export default function ExtensionSection() {
    const extensions = [
        { name: "Chrome", image: Chrome, version: "Minmum version 62" },
        { name: "Firefox", image: Firefox, version: "Minmum version 55" },
        { name: "Opera", image: Opera, version: "Minmum version 46" }
    ];
  return (
    <div className="py-10 tablet:py-25 px-6 tablet:px-0">
      <div className="max-w-360 mx-auto">
        <div className="flex flex-col items-center">
          <h2 className="text-2xl tablet:text-3xl font-semibold text-Blue-950 mb-4">
            Download the extension
          </h2>
          <p className="text-center max-w-120 text-gray-500 text-lg mb-10">
            We’ve got more browsers in the pipeline. Please do let us know if
            you’ve got a favourite you’d like us to prioritize.
          </p>
          <div className="grid grid-cols-1 tablet:grid-cols-3 gap-6">
            <Extension extension={extensions[0]} height={"350px"} name={extensions[0].name} version={extensions[0].version} image={extensions[0].image} />
            <Extension extension={extensions[1]} marginTop="40px" height="350px" name={extensions[1].name} version={extensions[1].version} image={extensions[1].image} />
            <Extension extension={extensions[2]} marginTop='80px' name={extensions[2].name} version={extensions[2].version} image={extensions[2].image} /> 
          </div>
        </div>
      </div>
    </div>
  );
}
