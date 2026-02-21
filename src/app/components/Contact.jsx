"use client";
import React, { useState } from "react";

import ErrorIcon from "../assets/images/icon-error.svg";
import Image from "next/image";

export default function Contact() {
  const [email, setEmail] = useState("");
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const showError = () => {
    return !isValidEmail(email) && email.length > 0;
  };
  return (
    <section id="contact" className="py-20 px-8 bg-Blue-600 z-20 relative">
      <div className="max-w-xl mx-auto flex flex-col items-center">
        <h3 className="text-Grey-50 uppercase tracking-widest text-center mb-2 tablet:mb-8">
          35,000+ already joined
        </h3>
        <h2 className="text-Grey-50 text-center max-w-sm text-3xl font-semibold tracking-wide">
          Stay up-to-date with what we’re doing
        </h2>
        <div className="flex flex-col tablet:flex-row items-center gap-4 tablet:gap-0 w-full px-3 mt-8">
          <div className={`relative px-1 tablet:px-3 w-full`}>
            <input
              type="email"
              placeholder="Enter your email address"
              className={`p-4 w-full tablet:w-70 bg-Grey-50 placeholder:text-gray-300 rounded-sm focus:outline-none text-gray-700`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Image
              src={ErrorIcon}
              alt="Error Icon"
              className={`absolute right-6 w-6 top-1/2 transform -translate-y-1/2 ${showError() ? "block" : "hidden"}`}
            />

            {showError() && (
              <div className="absolute left-0 tablet:left-2 -top-1 bg-Red-400 h-22 w-full tablet:w-[95%] rounded-sm -z-10 text-sm flex items-end">
                <p className="pl-4 pb-1 italic text-Grey-50 text-xs">
                  Whoops, make sure it's an email
                </p>
              </div>
            )}
          </div>
          <button
            className={`px-6 py-4 w-full rounded-sm bg-Red-400 text-white rounded-r-sm hover:border-3 hover:border-Red-400 hover:bg-white duration-300 transition-colors hover:text-Red-400 active:translate-y-1 ${showError() ? "mt-5 tablet:mt-0" : "mt-0"}`}
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
