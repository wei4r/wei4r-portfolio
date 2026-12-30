"use client";
import Link from "next/link";
import React, { useState } from "react";
import NavLink from "./NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverlay";
import { space_mono } from "../fonts";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  title: string;
  path: string;
}

const navLinks: NavItem[] = [
  {
    title: "About",
    path: "/#about",
  },
  {
    title: "Projects",
    path: "/#projects",
  },
  {
    title: "Blog",
    path: "/blog",
  },
  {
    title: "QR Code",
    path: "/qrcode",
  },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState<boolean>(false);

  return (
    <nav className={`site-nav fixed border-[#33353F] top-0 left-0 right-0 z-30 bg-[#121212] bg-opacity-100 margin:auto w-full ${space_mono.className}`}>
      <div className="flex container lg:py-2 flex-wrap items-center justify-between px-8 py-1 w-full max-w-full">
        <Link
          href={"/"}
          className="text-2xl lg:text-3xl text-yellow-500 font-semibold"
        >
          wei4r
        </Link>
        <div className="mobile-menu flex items-center gap-3 md:hidden">
          <ThemeToggle />
          {!navbarOpen ? (
            <button
              onClick={() => setNavbarOpen(true)}
              className="flex items-center px-3 py-2 border rounded border-slate-200 text-slate-200 hover:text-white hover:border-white"
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={() => setNavbarOpen(false)}
              className="flex items-center px-3 py-2 border rounded border-slate-200 text-slate-200 hover:text-white hover:border-white"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="menu hidden md:block md:w-auto" id="navbar">
          <div className="flex items-center gap-6">
            <ul className="flex p-4 md:p-0 md:flex-row md:space-x-8 mt-0">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <NavLink href={link.path} title={link.title} />
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </div>
        </div>
      </div>
      {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
    </nav>
  );
};

export default Navbar;