'use client'
import { useState } from 'react';
import Link from "next/link";


export default function Home() {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div className="font-sans px-6 py-10">
    <div className="h-screen flex">

      {/* LEFT COLUMN — 1/2 */}
      <div className="w-[40%] pl-8 overflow-y-auto no-scrollbar overscroll-contain">
        <div className="flex items-start mb-12 gap-16 font-mono text-sm mb-22">
          <div className="w-[110px]">
            <p className="text-black">
              ASYA TARABAR
            </p>
          </div>
          <div className="w-[110px]">
            <p className="text-subtitle">
              JUNIOR @ YALE STUDYING COMPUTER SCIENCE AND GRAPHIC DESIGN
            </p>
          </div>

          {/* Column 3 — stacked links */}
          <div className="flex flex-col text-sm text-subtitle lead leading-normal">
            
            <a href="mailto:asya.tarabar@yale.edu" className="hover:text-black transition-colors">
              EMAIL
            </a>
            <a href="https://www.linkedin.com/in/asyatarabar/" target="_blank" className="hover:text-black transition-colors">
              LINKEDIN
            </a>
          </div>
        </div>
        
       
 
        <div className="flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            SMALLER THINGS
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
        </div>

        {/* Projects */}
        <div className="space-y-10">
         
        {/* cruise ships chap book */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Text */}
          <div className="md:max-w-[50%]">
            <p className="text-md/6">
              Shipping Out / <span className="text-lg/6 font-serif"> Chapbook Project</span>
            </p>
          </div>

          {/* Image */}
          <div className="group relative w-full md:w-[40%] md:ml-auto">
            <Link href="/ship">
              <div className="rounded-xs bg-grey aspect-[13/12]"></div>
              <img
                src="/homecruiseships.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[85%] object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>
        </div>

        {/* portrait */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Text */}
          <div className="md:max-w-[50%]">
            <p className="text-md/6">
              Yasin / <span className="text-lg/6 font-serif"> Trompe-l'œil</span>
            </p>
          </div>

          {/* Image */}
          <div className="group relative w-full md:w-[40%] md:ml-auto">
            <Link href="/yasin">
              <div className="rounded-xs bg-grey aspect-[13/12]"></div>
              <img
                src="/homeyasin.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[75%] w-[75%] object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>
        </div>

        {/* self portrait */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Text */}
          <div className="md:max-w-[50%]">
            <p className="text-md/6">
              Food Truck Paradise / <span className="text-lg/6 font-serif"> Public Space Pamphlet</span>
            </p>
          </div>

          {/* Image */}
          <div className="group relative w-full md:w-[40%] md:ml-auto">
            <Link href="/foodtruck">
              <div className="rounded-xs bg-grey aspect-[13/12]"></div>
              <img
                src="/foodtruck4.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[75%] w-[80%] object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>
        </div>

        {/* self portrait */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Text */}
          <div className="md:max-w-[50%]">
            <p className="text-md/6">
              Asya / <span className="text-lg/6 font-serif"> Self Portrait</span>
            </p>
          </div>

          {/* Image */}
          <div className="group relative w-full md:w-[40%] md:ml-auto">
            <Link href="/asya">
              <div className="rounded-xs bg-grey aspect-[13/12]"></div>
              <img
                src="/homeasya.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[75%] w-[75%] object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>
        </div>

        {/* self portrait */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Text */}
          <div className="md:max-w-[50%]">
            <p className="text-md/6">
              Mongooses / <span className="text-lg/6 font-serif"> Environmental Poster</span>
            </p>
          </div>

          {/* Image */}
          <div className="group relative w-full md:w-[40%] md:ml-auto">
            <Link href="/mongooses">
              <div className="rounded-xs bg-grey aspect-[13/12]"></div>
              <img
                src="/mongooses.jpg"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>
        </div>

        {/* self portrait */}
        <div className="flex flex-col md:flex-row items-start gap-6 mb-24">
          {/* Text */}
          <div className="md:max-w-[50%]">
            <p className="text-md/6">
              Wired / <span className="text-lg/6 font-serif"> Material Letterform</span>
            </p>
          </div>

          {/* Image */}
          <div className="group relative w-full md:w-[40%] md:ml-auto">
            <Link href="/wired">
              <div className="rounded-xs bg-grey aspect-[13/12]"></div>
              <img
                src="/wired0.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[80%] w-[75%] object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </div>
        </div>

        

          {/* Add more projects here */}

        </div>
      </div>


    {/* RIGHT COLUMN — 1/2 */}
    <div className="w-[60%] pl-16 pr-8 overflow-y-auto no-scrollbar overscroll-contain">

        <div className="flex items-center gap-4 mb-6">
          
          <p className="font-mono text-subtitle text-sm">
            PRODUCT
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
        </div>
       


        {/* Projects */}
        <div className="space-y-8">
         
        {/* workplace surveillance tracker */}
        {/* workplace surveillance tracker */}
<div className="mb-12">
  <div className="group relative w-full md:ml-auto">
    <a href="/wsit" className="block">
      <div className="rounded-xs bg-[#5E0000] aspect-[3]"></div>
    </a>
    <img
      src="/homewsit.png"
      alt="Workplace Surveillance Tracker"
      className="
        absolute -bottom-0.75 left-4
        h-[85%] w-[85%]
        object-contain rounded-xl
        pointer-events-none
        origin-bottom-left
        transition-transform duration-300 ease-out
        group-hover:scale-105
      "
    />
  </div>

  <div className="flex justify-between items-start mt-4">
    {/* Text */}
    <div className="w-[45%]">
      <p className="text-md/6">Workplace Surveillance Tracker</p>
      <p className="text-lg/6 font-serif">Research Project @ Carnegie Mellon</p>
      <p className="text-sm/4.5 mt-6 text-subtitle">
        A database and tool designed from the bottom up to support workers navigate workplace surveillance.
      </p>
    </div>

    {/* Case Study Link */}
    <a
      href="/wsit"
      className="border-[0.5px] border-black px-3 py-2 text-sm font-mono hover:bg-grey transition mt-1"
    >
      CASE STUDY →
    </a>
  </div>
</div>
        <div className="mb-24">
  <div className="group relative w-full md:ml-auto">
    <a href="/yaleims" className="block">
      <div className="rounded-xs bg-blau aspect-[3]"></div>
    </a>
    <img
      src="/yaleims0.png"
      alt="Workplace Surveillance Tracker"
      className="
        absolute top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2
        h-[75%] w-[85%]
        object-contain rounded-xl
        pointer-events-none
        origin-center
        transition-transform duration-300 ease-out
        group-hover:scale-105
      "
    />
  </div>

  <div className="flex justify-between items-start mt-4">
    {/* Text */}
    <div className="w-[45%]">
      <p className="text-md/6">Yale Intramurals</p>
      <p className="text-lg/6 font-serif">Sports Standing Website</p>
      <p className="text-sm/4.5 mt-6 text-subtitle">
        Making a place for school intramural sports to allow students to stay in the loop.
      </p>
    </div>

    {/* Case Study Link */}
    <a
      href="/yaleims"
      className="border-[0.5px] border-black px-3 py-2 text-sm font-mono hover:bg-grey transition mt-1"
    >
      CASE STUDY →
    </a>
  </div>
</div>


          {/* Add more projects here */}

        </div>
      </div>

    </div>
    </div>
  );
}