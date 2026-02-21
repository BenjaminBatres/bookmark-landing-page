import Image from "next/image";
import React from "react";
import CloseIcon from "../assets/images/icon-close.svg";
import FacebookIcon from "../assets/images/icon-facebook.svg";
import TwitterIcon from "../assets/images/icon-twitter.svg";
import Logo from "../assets/images/logo-bookmark.svg";

export default function Menu({ setIsMenuOpen, links }) {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-Blue-950/95 flex flex-col items-center justify-between z-50">
      <div className="p-8 w-full flex flex-col transition-opacity duration-300">
        <div className="flex justify-between items-center">
          <Image
            src={Logo}
            alt="Bookmark Logo"
            className="my-6 bg-white p-1 rounded-sm"
          />
          <button
            onClick={() => setIsMenuOpen(false)}
            className="opacity-100 hover:opacity-50 transition-opacity"
          >
            <Image src={CloseIcon} alt="Close Menu Icon" width={20} />
          </button>
        </div>
        <ul className="flex flex-col my-8">
          {links.map((link, index) => (
            <li
              key={index}
              onClick={() => setIsMenuOpen(false)}
              className="border-t border-Grey-50/30 py-5 nth-3:border-b text-center"
            >
              <a
                href={link.path}
                className="text-lg sm:text-xl uppercase tracking-[2px] text-Grey-50 hover:text-red-400"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <button className="uppercase py-2 border-2 rounded-md text-lg sm:text-xl border-Grey-50 text-Grey-50 font-semibold tracking-[2px]">
          Login
        </button>
      </div>
      <div className="flex justify-center items-center mb-12">
        <Image
          src={FacebookIcon}
          alt="Facebook Icon"
          className="mx-4 w-7 sm:w-10 hover:opacity-50 transition-opacity"
        />
        <Image
          src={TwitterIcon}
          alt="Twitter Icon"
          className="mx-4 w-7 sm:w-10 hover:opacity-50 transition-opacity"
        />
      </div>
    </div>
  );
}
