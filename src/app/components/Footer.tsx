import Link from "next/link";
import React from "react";
import { space_mono } from "../fonts";

const Footer = () => {
  return (
    <footer className="flex justify-center footer border z-10 border-t-[#33353F] border-l-transparent border-r-transparent text-white">
      <div className={`container p-8 flex flex-col items-center gap-2 sm:flex-row sm:justify-between ${space_mono.className}`}>
        <Link
          href={"/"}
          className="text-2xl lg:text-3xl text-yellow-500 font-semibold shrink-0"
        >
          wei4r
        </Link>
        <p className="text-slate-700 text-center sm:text-right text-xs sm:text-base">© {new Date().getFullYear()} wei4r. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;