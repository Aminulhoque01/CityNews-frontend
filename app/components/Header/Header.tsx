"use client";

import Link from "next/link";
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import { IoMdSearch, IoMdMenu, IoMdClose } from "react-icons/io";

const navLinks = [
  "Home",
  "News",
  "Politics",
  "Business",
  "National",
  "Culture",
  "Opinion",
  "Lifestyle",
  "Sports",
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="bg-white relative z-50">
        <h1 className="text-xl font-bold text-center tracking-wide uppercase py-2">
          The Downtown
        </h1>

        {/* NAVBAR */}
        <div className="max-w-[1240px] mx-auto px-4 py-2 border-b flex items-center justify-between">
          {/* Mobile menu */}
          <button
            onClick={() => setMenuOpen(true)}
            className="text-2xl text-black"
          >
            <IoMdMenu />
          </button>

          <nav className="hidden md:block">
            <ul className="flex gap-6 text-sm font-medium uppercase">
              {navLinks.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-800 hover:text-red-600 transition"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Search toggle */}
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            className="text-xl"
          >
            {searchOpen ? <IoMdClose /> : <IoMdSearch />}
          </button>
        </div>

        {/* SEARCH DROPDOWN */}
        <div
          className={`absolute left-0 right-0 bg-white border-b shadow-sm
          transition-all duration-300 overflow-hidden
          ${searchOpen ? "max-h-32 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="max-w-[1240px] mx-auto px-4 py-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full border rounded-md pl-4 pr-10 py-2
                focus:outline-none focus:ring-2 focus:ring-black"
              />

              {/* Icon inside input */}
              <IoMdSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </div>
        </div>
      </header>

      {/* LEFT SIDEBAR */}
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
