import React from 'react'
import Logo from '../assets/images/logo-bookmark.svg'
import Image from 'next/image'
import Link from 'next/link';
import { FaTwitter } from "react-icons/fa";
import { ImFacebook2 } from "react-icons/im";


export default function Footer() {
     const links = [
    { name: "Features", path: "#features" },
    { name: "Prices", path: "#prices" },
    { name: "Contact", path: "#contact" },
  ];
  return (
    <div className="bg-Blue-950 p-8">
        <div className='max-w-360 mx-auto flex justify-between gap-8 flex-col tablet:flex-row items-center'>
            <div className='flex flex-col tablet:flex-row items-center gap-8 tablet:gap-12'>
        <Image src={Logo} alt="Bookmark Logo" className="bg-white" />
        {links.map((link, index) => (
            <Link key={index} href={link.path} className="text-Grey-50 uppercase text-sm hover:text-Red-400 tracking-wider">
                {link.name}
            </Link>
        ))}
        </div>
            <div className='flex gap-10'>
                <ImFacebook2  className='text-Grey-50 text-2xl hover:text-Red-400 cursor-pointer'/>
               <FaTwitter  className='text-Grey-50 text-2xl hover:text-Red-400 cursor-pointer'/>
            </div>

        </div>
    </div>
  )
}
