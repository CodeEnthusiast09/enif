"use client";

import { Button } from "@/components/button";
import { useState } from "react";
import { RiMenu4Line } from "react-icons/ri";
import { FaTimes } from "react-icons/fa";
import { navItems } from "./navbar.data";
import { NavItem } from "@/interface/global";
import { NavBarItem } from "./navbar-item";
import Image from "next/image";

export const Navbar = () => {
  const [showNav, setShowNav] = useState(false);

  const toggleNav = () => {
    setShowNav((prev: boolean) => !prev);
  };

  return (
    <header className="bg-primary-100 w-full flex items-center justify-between px-4 py-3 xl:px-20 xl:py-[26px]">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image
          alt="logo"
          src="/images/logo.png"
          width={145}
          height={82}
          className="w-24 h-8"
        />
      </div>

      {/* Desktop Navbar - Centered */}
      <nav className="hidden xl:flex items-center justify-center flex-1">
        <ul className="flex items-center gap-8">
          {navItems.map((item: NavItem, index: number) => (
            <NavBarItem key={index} item={item} onClick={() => toggleNav()} />
          ))}
        </ul>
      </nav>

      {/* Desktop Buttons */}
      <div className="hidden xl:flex items-center gap-5">
        <Button
          variant="transparent"
          className="text-[17px] cursor-pointer whitespace-nowrap"
        >
          Request Demo
        </Button>

        <Button
          variant="primary"
          size="lg"
          className="text-[17px] cursor-pointer whitespace-nowrap"
        >
          Get Started
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-4 xl:hidden">
        <Button variant="mobile-nav" onClick={toggleNav}>
          <RiMenu4Line className="text-3xl text-background" />
        </Button>
      </div>

      {/* Mobile Navbar - Full Screen */}
      <div
        className={`fixed inset-0 bg-primary-100 z-50 transition-transform duration-500 ${
          showNav ? "translate-x-0" : "translate-x-full"
        } xl:hidden`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <Image
            alt="logo"
            src="/images/logo.png"
            width={145}
            height={82}
            className="w-24 h-8"
          />
          <Button
            onClick={toggleNav}
            variant="mobile-nav"
            className="bg-transparent hover:bg-transparent"
          >
            <FaTimes className="text-background text-2xl" />
          </Button>
        </div>

        <nav className="px-5 py-6 h-full overflow-auto">
          <ul className="flex flex-col gap-8">
            {navItems.map((item: NavItem, index: number) => (
              <NavBarItem key={index} item={item} onClick={toggleNav} />
            ))}

            <hr className="h-[1px] bg-primary-200" />

            <div className="flex flex-col items-start gap-5">
              <Button
                variant="transparent"
                className="w-full text-[14px] rounded-2xl"
              >
                Request Demo
              </Button>

              <Button
                variant="secondary"
                className="w-full text-[14px] rounded-2xl"
              >
                Get Started
              </Button>
            </div>
          </ul>
        </nav>
      </div>
    </header>
  );
};
