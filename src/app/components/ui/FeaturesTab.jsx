"use client";
import React, { useState } from "react";
import Tab1 from "../../assets/images/illustration-features-tab-1.svg";
import Tab2 from "../../assets/images/illustration-features-tab-2.svg";
import Tab3 from "../../assets/images/illustration-features-tab-3.svg";
import FeatureTabInfo from "./FeatureTabInfo";

export default function FeaturesTab() {
  const tabs = ["Simple Bookmarking", "Speedy Searching", "Easy Sharing"];
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      <div className="flex flex-col items-center tablet:flex-row tablet:border-b tablet:border-gray-300 max-w-2xl tablet:max-w-5xl mx-auto sm:px-8 tablet:px-0">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-10 tablet:w-[33%] py-4 border-gray-300 border-t tablet:border-0 nth-3:border-b tablet:nth-3:border-b-0  w-full relative ${index === activeTab ? "text-Blue-950" : "text-gray-500 hover:text-Red-400"}`}
          >
            <div className="relative flex justify-center">
              {tab}
              <div
                className={`h-1 w-[50%] tablet:hidden absolute top-9 transition-opacity duration-400  ${index === activeTab ? "bg-Red-400 opacity-100" : "opacity-0"}`}
              ></div>
            </div>

            <div
              className={`hidden tablet:block h-1 w-full absolute left-48 sm:left-53 sm:right-50 tablet:right-83 tablet:left-0! bottom-0 transition-opacity duration-400  ${index === activeTab ? "bg-Red-400 opacity-100" : "opacity-0"}`}
            ></div>
          </button>
        ))}
      </div>

      <div className="py-15">
        {activeTab === 0 && (
          <FeatureTabInfo
            title="Bookmark in one click"
            description="Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites."
            image={Tab1}
          />
        )}
        {activeTab === 1 && (
          <FeatureTabInfo
            title="Intelligent search"
            description="Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks."
            image={Tab2}
          />
        )}
        {activeTab === 2 && (
          <FeatureTabInfo
            title="Share your bookmarks"
            description="Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button."
            image={Tab3}
          />
        )}
      </div>
    </>
  );
}
