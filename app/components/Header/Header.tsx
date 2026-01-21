"use client";

import Link from "next/link";
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import { IoMdSearch } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";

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
      <header className="bg-white  ">
         
          <h1 className="text-xl font-bold text-center tracking-wide uppercase">
            The Downtown
          </h1>
         


        {/* NAVBAR */}
        <div className="max-w-[1240px] mx-auto px-4 py-2 border-b flex items-center justify-between">
          {/* Mobile menu */}
          <button
            onClick={() => setMenuOpen(true)}
            className="text-2xl   text-black"
          >
            <IoMdMenu />
          </button>
          <nav className="  mx-auto px-4 hidden md:block ">
            <ul className="flex justify-center gap-6 py-3 text-sm font-medium uppercase">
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
          {/* Search Icon */}
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            className="text-xl"
          >
            {searchOpen ? "✕" : <IoMdSearch />}
          </button>
        </div>

        {/* SEARCH BAR (TOGGLE) */}
        <div
          className={`overflow-hidden transition-all duration-300 border-b
          ${searchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="mx-auto px-4 py-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
            />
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
