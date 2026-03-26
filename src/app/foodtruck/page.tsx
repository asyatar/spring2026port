'use client'

import Link from "next/link";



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
          Brand Identity + Pamphlet
        </p>
        <p className="tracking-tight text-sm font-mono text-subtitle mt-1">
          FALL 2023
        </p>

        <p className="mt-6 text-sm">
          Reimagining a line of food trucks located by Long Wharf, New Haven, known as "Food Truck Paradise".
        </p>

        <div className="text-sm font-mono mt-6">
        <div className="flex flex-col w-[110px]">
          <p className="text-subtitle">MATERIALS:</p>
          <p className="text-black">GOAUCHE ILLUSTRATION & ADOBE</p>
        </div>

    </div>
      </div>
      </div>
      
      {/* RIGHT SIDE */}
      <div className="w-[60%]">
      

      </div>
    </div>
    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[1.9]"></div>
              <img
                src="/foodtruck1.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
      <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[1.9]"></div>
              <img
                src="/foodtruck2.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[1.9]"></div>
              <img
                src="/foodtruck3.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>

    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[1.9]"></div>
              <img
                src="/foodtruck4.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        
    {/* NEXT LINK */}
<Link
  href="/asya"
  className="text-right block text-sm text-subtitle hover:text-black transition-colors font-mono"
>
  NEXT SMALL THING →
</Link>
 


  
  </div>
  </div>

</div>
  );
}