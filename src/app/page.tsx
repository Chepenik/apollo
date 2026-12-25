"use client"

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);

  if (typeof window !== 'undefined') {
    console.log("there is no second best");
  }

  return (
    <div className="relative h-screen bg-[#301f13] flex justify-center items-center">
      {/* Apollo Image Container */}
      <div className="relative w-full h-0 pb-[56.25%]">
        <Image
          src="https://i.nostr.build/LeVgQ.png"
          alt="Apollo"
          layout="fill"
          objectFit="contain"
          className="z-0"
          width={undefined}
          height={undefined}
        />
      </div>

      {/* Overlay content */}
      <div className="absolute mb-32 sm:mb-6 inset-0 flex flex-col items-center justify-center z-10">
        {/* Spacer div to push content to the bottom */}
        <div className="flex-grow" />

        <h1 className="rounded bg-[#301f13]/80 text-[#f4eae4] text-lg sm:text-xl text-center px-4 py-1 mx-4 mb-2">
          An open foot and lower body health protocol
        </h1>

        {/* Enter Button */}
        <Link href="/donors">
          <p
            className="enter-button"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Enter
          </p>
        </Link>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-6 mt-4 text-sm text-gray-300">
          <Link href="/bestpractices" className="hover:underline">Best practices</Link>
          <Link href="/whitepaper" className="hover:underline">Whitepaper</Link>
          <Link href="/privacy" className="hover:underline">Privacy and terms</Link>
        </nav>
      </div>
    </div>
  );
}
