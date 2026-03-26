'use client'
import { useState } from 'react';
import Link from "next/link";
import Sidebar from "@/components/Sidebarr";


export default function Home() {
  return (
    <div className="font-sans relative mb-20">
      <Sidebar />

  {/* 80% centered column */}
  <div className="flex-1">
  <div className="w-[60%] mx-auto mt-10 space-y-12">

   {/* Section content */}
  <div id="overview">
    <div className="flex items-center gap-4 mb-6">
              <p className="font-mono text-subtitle text-sm">
                OVERVIEW
              </p>
              <div className="h-[0.5px] bg-subtitle flex-1"></div>
        </div>


   {/* Image */}
<div className="group relative w-full md:ml-auto">
  <div className="rounded-xs bg-blau aspect-[4]"></div>

  <img
    src="/yaleims0.png"
    alt="Yale Intramural Website Design"
    className="absolute top-1/2 left-1/2
           -translate-x-[85%] -translate-y-1/2
           h-[80%] w-[85%] object-contain rounded-xl"
  />
</div>

    {/* Two-column layout */}
    <div className="flex justify-between gap-12 mt-6">

      {/* LEFT SIDE */}
      <div className="max-w-lg">
        <p className="tracking-tight text-2xl">
          Yale Intramural Website Design
        </p>
        <p className="tracking-tight text-sm font-mono text-subtitle mt-1">
          SPRING 2024
        </p>

        <p className="mt-6 text-sm">
        Our team was tasked with designing a website to serve as a central hub for Yale Intramural participants, providing easy access to schedules, scores, and standings while reflecting the competitive nature of IMs.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex gap-16 text-sm font-mono">


        <div className="flex flex-col w-[110px]">
          <p className="text-subtitle">TOOLS:</p>
          <p className="text-black">FIGMA</p>
        </div>

        <div className="flex flex-col w-[110px]">
          <p className="text-subtitle">PEOPLE:</p>
          <p className="text-black">NAOMI LING, LILY LIN</p>
        </div>

    </div>
    </div>

  </div>

<div id="question">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            QUESTION
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    <div className="w-[55%] mx-auto">

      <p className="text-2xl mt-10"> 
      How can we make IMS information <span className="font-serif text-3xl">intuitive</span> and <span className="font-serif text-3xl">accessible</span>?
      </p>
      <p className="text-sm mt-8">In one year, thousands of students play 18 different sports at almost 2000 different matches at Yale. (This is only about intramural sports, by the way.)</p>
      <p className="text-sm mt-4">The school-sponsored website includes a page that ships you off to separate Google spreadsheets in order to track the schedule, the standings, and the sport-specific brackets.</p>
      <p className="text-sm mt-4">The point of this project was to create a central place to access all of this information and make it interesting. Sports are supposed to be fun! </p>

    </div>
    <div className="group relative w-full md:ml-auto mt-8">
              <div className="rounded-xs bg-grey aspect-[2.9]"></div>
              <img
                src="/yaleims1.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain rounded-xl"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Not even all the separate spreadsheets used for one season        
        </p>
  </div>

  <div id="research">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            RESEARCH
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>

    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Preliminary Issues
        </p>
        <p className="text-sm mt-6">
        Before conducting user interviews, some problems were already pretty apparent.
        </p>
        <p className="text-sm mt-4">
        One: manual search was reallly challenging by having to navigate different spreadsheets and use control F to try to find what you were looking for. Two: there was also no filtering to look at things by college, or by date, or by anything but the sport.
        </p>
        <p className="text-sm mt-4">
        This led to a lot of confusion.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[2]"></div>
            <img
              src="/yaleims2.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      Real messages from my team's IM groupchat   
     </p>

      </div>
    </div>
    <div className="w-[55%] mx-auto">
        <p className="text-2xl mt-12"> 
        It's a competition
        </p>
        <p className="text-sm mt-6">
          Beyond thinking about centralization and easy navigation, we wanted to make something that was exciting to use. At the end of the year, one of the colleges wins the Tyng Cup if they collected the most points throughout the three seasons. We wanted to make something energetic and bold to reflect the competitive and intensity of IMs. 
        </p>
    </div>

    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Challenges according to the user
        </p>
        <p className="text-sm mt-6">
         We started interviewing students both involved and not involved in IMs. They reiterated a lot of initial thoughts that our team had, but brought some additional insights, like how challenging it was to make sure enough people showed up to each game. The current method was just to like a message in a groupchat and hope for the best.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%] flex items-center">
        <div>
          <p className="text-3xl font-serif text-subtitle"> 
            "Having to like messages in the group chat to confirm attendance ... I feel like there's a better way to do that"
          </p>
          <p className="text-sm mt-2 text-subtitle">
            - A Yale IMs veteran
          </p>
        </div>
      </div>
    </div>
        
  </div>


    <div id="foundation">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            FOUNDATION
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>

    <div className="w-[55%] mx-auto">
        <p className="text-2xl mt-12"> 
        User flow
        </p>
        <p className="text-sm mt-6">
          After identifying core features and pages, we established an uncomplicated user flow. When visting the website, the user must pass through a login page and API to sign into their actual Yale account. There, they start at the home/leaderboard page, which gives them access to all other pages through the upper navigation bar. 
        </p>
    </div>

    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-grey aspect-[2.4]"></div>
              <img
                src="/yaleims3.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Preliminary user flow chart with corresponding basic components for each page
        </p>

    <div className="w-[55%] mx-auto">
        <p className="text-2xl mt-12"> 
        Wireframing
        </p>
        <p className="text-sm mt-6">
        	
        We created low-fidelity wireframes. We faced challenges with the scores and schedules pages, which function similarly, and ultimately combined list and calendar components to address this. We also at first struggled to populate the profile page with enough information, but eventually settled on how best to personalize that information.  
        </p>
    </div>

    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-grey aspect-[2.1]"></div>
              <img
                src="/yaleims4.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Home page
        </p>

    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[1.65]"></div>
              <img
                src="/yaleims5.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Combining calendar and list view for the schedule page
        </p>
    
    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[2.1]"></div>
              <img
                src="/yaleims6.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Score page
        </p>

    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[1.9]"></div>
              <img
                src="/yaleims7.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Personalized about page with upcoming events
        </p>

    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[2.1]"></div>
              <img
                src="/yaleims8.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       An about page for the overview of IMs
        </p>
  </div>
  

    <div id="first-iteration">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            FIRST ITERATION
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>

    <div className="w-[55%] mx-auto">
        <p className="text-2xl mt-12"> 
        Pivoting
        </p>
        <p className="text-sm mt-6">
          After developing the first iteration of higher fidelity protoypes, we didn't like what we had ended up making. We tried to go for a collegiate-inspired color scheme and a typeface we could already trust, but it just ended up in a really bland and unexciting platform.
        </p>
    </div>

    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-grey aspect-[1.2]"></div>
              <img
                src="/yaleims9.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[90%] max-w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Home page (first iteration) 
        </p>

    <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-grey aspect-[2.3]"></div>
              <img
                src="/yaleims10.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] max-w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
       Schedules and scores first iteration
        </p>

  </div>
  

  <div id="second-iteration">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            SECOND ITERATION
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        New visual direction
        </p>
        <p className="text-sm mt-6">
       We changed a lot: The font was switched to a monospace to draw inspiration from scoreboards and video games, while we also adopted a much more intense, Yale-ish blue. These changes did a lot for making a more exciting, sports-themed website.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[2]"></div>
            <img
              src="/yaleims11.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      Bolder, more exciting direction     
     </p>

     

      </div>

    
    </div>

    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-blau aspect-[1.05]"></div>
              <img
                src="/yaleims12.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[95%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Finalized homepage      
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-blau aspect-[1.12]"></div>
              <img
                src="/yaleims13.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[90%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Top of the scores page   
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-blau aspect-[1.25]"></div>
              <img
                src="/yaleims14.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[90%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Personal profile page to get college-specific notifcations and see upcoming games
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-blau aspect-[1.2]"></div>
              <img
                src="/yaleims15.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[90%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Finalized schedule page (with combined calendar and list view)   
        </p>
  </div>

  <div id="after">
  <div className="question flex items-center gap-4 mb-6 mt-10">
          <p className="font-mono text-subtitle text-sm">
            AFTER
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>

    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Thoughts
        </p>
        <p className="text-sm mt-6">
          IMs are something I personally am really invested in, and it feels rewarding to make something that further benefits it and its community. 
        </p>
        <p className="text-sm mt-6">
         On a more technical note, this was a new experience designing an extensive design language from scratch, working personally with user interviews and feedback, and having to go back to the drawing board. In the future, I hope to do more extensive interviews with possible qualitative feedback, and to be sure to conduct interviews further along the design process and not just at the beginning and end.
        </p>
      </div>
      
      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <p className="text-2xl"> 
        Deployment
        </p>
        <p className="text-sm mt-6">
          The Yale Computer Society is in the process of developing this website! Exact deployment TBD.
        </p>
      </div>
    </div>
    
  </div>
  

    <Link
  href="/wsit"
  className="text-right block text-sm text-subtitle hover:text-black transition-colors font-mono"
>
  NEXT CASE STUDY →
</Link>

  </div>
  </div>

</div>
  );
}