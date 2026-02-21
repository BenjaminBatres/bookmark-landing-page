"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "../assets/images/logo-bookmark.svg";
import HambugerIcon from "../assets/images/icon-hamburger.svg";
import Menu from "./Menu";

export default function Navbar() {
  const links = [
    { name: "Features", path: "#features" },
    { name: "Prices", path: "#prices" },
    { name: "Contact", path: "#contact" },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <>
      <nav className={`max-w-360 mx-auto h-25 flex justify-between items-center px-8 2xl:px-0 ${isMenuOpen ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}>
        <Image src={Logo} alt="Bookmark Logo" />
        <ul className="hidden tablet:flex justify-between items-center gap-8">
          {links.map((link, index) => (
            <li key={index}>
              <a
                href={link.path}
                className="uppercase text-sm text-blue-950 hover:text-red-400"
              >
                {link.name}
              </a>
            </li>
          ))}
          <button className="bg-red-400 text-Grey-50 text-sm px-6 py-2 rounded-md duration-300 transition-colors hover:bg-Grey-50 hover:border border-red-400 hover:text-Red-400 uppercase">
            Login
          </button>
        </ul>
        <button onClick={() => setIsMenuOpen(true)} className="tablet:hidden">
          <Image src={HambugerIcon} alt="Hamburger Menu Icon" />
        </button>
      </nav>
      {isMenuOpen && (
       <Menu links={links} setIsMenuOpen={setIsMenuOpen} />
      )}
    </>
  );
}
