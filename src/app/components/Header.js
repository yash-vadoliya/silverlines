"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Typewriter } from "react-simple-typewriter";

export default function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>

      {/* Navbar */}
      <div className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold hover:text-blue-400 transition duration-300 cursor-pointer">
            SilverLines
          </h1>

          {/* Desktop Menu */}
          <nav className="space-x-6 hidden md:flex">
            <Link href="/" className="hover:text-blue-400 transition duration-300">Home</Link>
            <Link href="/about" className="hover:text-blue-400 transition duration-300">About</Link>
            <Link href="/whatsnew" className="hover:text-blue-400 transition duration-300">What's New</Link>
            <Link href="/service" className="hover:text-blue-400 transition duration-300">Service</Link>
            <Link href="/contact" className="hover:text-blue-400 transition duration-300">Contact</Link>

          </nav>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl hover:text-blue-400 transition duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-gray-700 px-6 pb-4 space-y-3">
            <Link href="/" className="block hover:bg-gray-600 p-2 rounded transition duration-300">Home</Link>
            <Link href="/about" className="block hover:bg-gray-600 p-2 rounded transition duration-300">About</Link>
            <Link href="/whatsnew" className="block hover:bg-gray-600 p-2 rounded transition duration-300">What's New</Link>
            <Link href="/service" className="block hover:bg-gray-600 p-2 rounded transition duration-300">Service</Link>
            <Link href="/contact" className="block hover:bg-gray-600 p-2 rounded transition duration-300">Contact</Link>

          </div>
        )}
      </div>

      {/* Hero Section */}
      <div className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              SilverLines
            </h1>

            {/* Typewriter Effect */}
            <h2 className="text-2xl md:text-3xl text-blue-400 font-semibold mb-6">
              <Typewriter
                words={[
                  "Easy Communication Solutions",
                  "Cloud Integration Services",
                  "Bulk SMS & Email Solutions",
                  "Tracking & Billing Systems"
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </h2>

            <p className="text-gray-300 text-lg">
              SilverLines provides modern communication systems including recharge
              systems, tracking solutions, bulk SMS, billing systems, and cloud
              integrations.
            </p>

          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <Image
              src="/silverLines.png"
              alt="SilverLines"
              width={500}
              height={350}
              className="rounded-lg shadow-lg transform transition duration-500 hover:scale-110 hover:rotate-1 hover:shadow-2xl"
            />
          </div>

        </div>
      </div>

    </header>
  );
}
