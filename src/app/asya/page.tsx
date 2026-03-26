'use client'
import { useState } from 'react';
import Link from "next/link";
import Sidebar from "@/components/Sidebar";


export default function Home() {
  return (
    <div className="font-sans relative mb-20">
      <div className="pl-6 fixed left-8 top-10 w-[160px]">
      <div className="font-mono text-sm space-y-4">

        {/* NAME */}
        <Link
          href="/"
          className="block text-black hover:text-subtitle transition-colors"
        >
          ASYA TARABAR
        </Link>

      

      </div>
    </div>

  {/* 80% centered column */}
  <div className="flex-1">
  <div className="w-[60%] mx-auto mt-10 space-y-12">

   {/* Section content */}
    <div className="flex items-center gap-4 mb-6 pt-2">
              
              <div className="h-[0.5px] bg-subtitle flex-1"></div>
        </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-10">

      {/* LEFT SIDE */}
      <div className="w-[40%]">
      <div className="w-[70%]">
        <p className="tracking-tight text-2xl">
          Self Portrait
        </p>
        <p className="tracking-tight text-sm font-mono text-subtitle mt-1">
          FALL 2025
        </p>

        <p className="mt-6 text-sm">
          I wanted to see if I could put pressure on the simple realism I'm used to doing.
        </p>

        <div className="text-sm font-mono mt-6">
        <div className="flex flex-col w-[110px]">
          <p className="text-subtitle">MATERIALS:</p>
          <p className="text-black">OIL PAINT ON 14 X 16 CANVAS</p>
        </div>

    </div>
      </div>
      </div>
      
      {/* RIGHT SIDE */}
      <div className="w-[60%]">
      <div className="">
            <div className=""></div>
            <img
              src="/homeasya.png"
              alt="Workplace Surveillance Tracker"
              className=""
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
     
     </p>

      </div>
    </div>
    {/* NEXT LINK */}
<Link
  href="/mongooses"
  className="fixed bottom-[40px] right-[20%]  right-10 text-sm text-subtitle hover:text-black transition-colors font-mono"
>
  NEXT SMALL THING →
</Link>
 


  
  </div>
  </div>

</div>
  );
}