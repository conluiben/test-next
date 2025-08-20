"use client";

import iconHambugerBlack from "@/assets/icon-hamburger.svg";
import iconHambugerWhite from "@/assets/icon-hamburger-white.svg";
import cdLogoWhite from "@/assets/cd-white.png";
import cdLogoBlack from "@/assets/cd-black.png";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuShown, setIsMenuShown] = useState(false);
  const sidebarRef = useRef(null);

  const menuItems = [
    "Home",
    "Who we are",
    "What we do",
    "CD Insights",
    "Career",
    "Contact Us",
  ];

  const currentPath = usePathname();
  const isHome = currentPath === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10); // threshold
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsMenuShown(false);
      }
    };
    if (isMenuShown) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuShown]);

  return (
    <>
      <div
        className={`${
          isHome ? "fixed" : "sticky"
        } w-full top-0 flex items-stretch gap-x-0 h-[80px] z-10 transition-colors duration-200 px-6 py-4 ${
          scrolled ? "bg-white" : "bg-transparent"
        }`}
      >
        <div className="flex items-center px-4 lg:hidden">
          <Image
            src={scrolled ? iconHambugerBlack : iconHambugerWhite}
            width={100}
            height={100}
            alt="Menu Icon"
            className="w-[20px] object-cover"
            onClick={() => setIsMenuShown(true)}
          />
        </div>
        <div
          className={`grow flex items-center px-8 gap-x-16 transition-colors duration-200 bg-transparent`}
        >
          <Image
            src={scrolled ? cdLogoBlack : cdLogoWhite}
            alt="CoreData logo"
            className="max-h-[40px] max-w-[fit-content] object-contain"
          />
          <div className="hidden lg:flex items-center gap-x-6">
            {menuItems.map((aLink, idx) => (
              <a
                href="#"
                key={idx}
                className={`${scrolled ? "text-black" : "text-white"}`}
              >
                {aLink}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center bg-[#008080] px-4 text-white text-xl 2xl:text-[2vh] rounded-xl">
          <a href="https://poe-au.coredata.com.au" target="_blank">
            JOIN US
          </a>
        </div>
      </div>
      {/* mobile navbar */}
      <div
        className={`fixed inset-0 z-100 bg-[rgba(0,0,0,0.5)] transition-opacity ${
          isMenuShown
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        } lg:hidden`}
      >
        <div
          ref={sidebarRef}
          className={`fixed top-0 left-0 h-full w-3/4 max-w-[300px] bg-white shadow-lg p-6 transform transition-transform duration-200 ${
            isMenuShown ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-6">
            <Image
              src={cdLogoBlack}
              alt="CoreData logo"
              className="max-h-[40px] object-contain"
            />
          </div>
          <nav className="flex flex-col gap-4">
            {menuItems.map((item, idx) => (
              <a
                href="#"
                key={idx}
                className="text-black text-lg"
                onClick={() => setIsMenuShown(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="https://poe-au.coredata.com.au"
              target="_blank"
              className="mt-4 bg-[#008080] text-white text-center py-2 rounded"
            >
              JOIN US
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
