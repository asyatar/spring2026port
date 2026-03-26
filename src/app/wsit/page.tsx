'use client'
import { useState } from 'react';
import Link from "next/link";
import Sidebar from "@/components/Sidebar";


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
              <div className="rounded-xs bg-[#5E0000] aspect-[4]"></div>
              <img
                src="/homewsit.png"
                alt="Workplace Surveillance Tracker"
                className="absolute bottom-0 -left-8 h-[85%] w-[85%] object-contain rounded-xl"
              />
          </div>

    {/* Two-column layout */}
    <div className="flex justify-between gap-12 mt-6">

      {/* LEFT SIDE */}
      <div className="max-w-lg">
        <p className="tracking-tight text-2xl">
          Workplace Surveillance Incident Tracker
        </p>
        <p className="tracking-tight text-sm font-mono text-subtitle mt-1">
          SUMMER 2025
        </p>

        <p className="mt-6 text-sm">
        Under the direction of CMU’s Human-Computer Interaction Institute, I was tasked with the complete design and implementation of a tracker to serve as a resource for  employees, researchers and policymakers about current surveillance practices and help them to take action.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex gap-16 text-sm font-mono">


        <div className="flex flex-col w-[110px]">
          <p className="text-subtitle">TOOLS:</p>
          <p className="text-black">FIGMA, NEXTJS, AIRTABLE</p>
        </div>

        <div className="flex flex-col w-[110px]">
          <p className="text-subtitle">PEOPLE:</p>
          <p className="text-black">MORGAN MCERLEAN, CELLA SUM</p>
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
      How do we help workers in a period of <span className="font-serif text-3xl">increasing workplace surveillance</span>?
      </p>
      <p className="text-sm mt-8">This stood at the core of our research.</p>
      <p className="text-sm mt-4">In an age of “bossware” proliferation, employees often find themselves under different surveillance technologies that cause harm, ranging from violations of health and safety concerns, to disciplinary action. While workplace surveillance has become increasingly common, little pressure has been placed on employers’ invasive surveillance practices and little support has been provided to help workers experiencing such surveillance. </p>
      <p className="text-sm mt-4">
      The first part of our research was creating a centralized database to collect reports of workplace surveillance across the country.  Sifting through 3,000 articles, MM and I catalogued cases that fell under the scope of workplace surveillance occurring US that recorded the explicit perpetrator and the type of surveillance imposed.
      </p>
      <p className="text-sm mt-4">
      After creating a database of more than 250 cases, we developed a taxonomy to better trace patterns and characteristics of workplace surveillance. This required reducing the device/mode, information collected, and surveillance harm into contained categories to better label each recorded case. This taxonomy is later detailed in a section of the final tool/website.      </p>

    </div>
    <div className="group relative w-full md:ml-auto mt-8">
              <div className="rounded-xs bg-grey aspect-[3]"></div>
              <img
                src="/wsit2.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain rounded-xl"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Part of the 250+ cases collected and catalogues in the backend database        
        </p>
  </div>

  <div id="core-features">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            CORE FEATURES
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Determining components of our tool
        </p>
        <p className="text-sm mt-6">
          We needed to figure out what exactly our tool would entail. What types of resources would be helpful for workers experiencing workplace surveillance? How do we make a database that is navigable and accessible?  What parts of the research process and taxonomy should be explained? 
        </p>
        <p className="text-sm mt-4">
        At the center: How do we build trust?        
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Building from a skeleton
        </p>
        <p className="text-sm mt-6">
        We were provided a limited prototype that served as a starting point for our core features.
        </p>
        <p className="text-sm mt-4">
        Using this as a baseline in conjunction with the needs of workers, we expanded what features would be core to our tool.
        </p>
      </div>
    </div>
    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-grey aspect-[2.8]"></div>
              <img
                src="/wsit3.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        The “home page” of the skeleton Surveillance Tracker, created in Notion      
        </p>

      <div className="group relative w-full md:ml-auto mt-12">
            <div className="rounded-xs bg-grey aspect-[2.8]"></div>
            <img
              src="/wsit4.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[55%] object-contain"
            />
        </div>
      <p className="text-xs mt-4 text-subtitle text-center">
      The “rights page” of the same prototype website      
     </p>

        <div className="w-[55%] mx-auto">
        <p className="text-2xl mt-12"> 
        List of core features
        </p>
        <p className="text-sm mt-6">
        The scope of this tool had to go beyond just a database.  Alongside a searchable tracker, we had to provide corresponding patterns, definitions of taxonomy, and descriptions of research process. We also had to provide a dynamic list of rights specific to categorized circumstances and the users’ respective state legislation.  Under the umbrella of “taking action”, we decided to address both short term and long term solutions, providing quick tips in addition to steps to taking legal action, organizing one’s workplace, and technology hacks to circumvent surveillance. Lastly, we had to provide an outlet to submit personal cases and gie context for the team behind this work to build further trust.
        </p>
        <p className="text-sm mt-4">
        The enumerated features were detailed but deliberate, used to both inform and empower workers experiencing workplace surveillance. 
        </p>

        </div>
  </div>


  <div id="foundation">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            FOUNDATION
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        A design language from scratch
        </p>
        <p className="text-sm mt-6">
        I was given a lot of flexibility to create a design language for this tool.  I quickly found myself turning to a palette of intensity that evokes ideas of surveillance, and typefaces that both complement each other and help create clear hierarchy of elements.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[2]"></div>
            <img
              src="/wsit5.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      Standardizing color choices and typefaces     
     </p>

      </div>
    </div>
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Information hierarcy
        </p>
        <p className="text-sm mt-6">
        I also standardised the text hierarchy and set guidelines for the use of each type of text. This proved to be particularly helpful in making the depths of information manageable and organized.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[1.3]"></div>
            <img
              src="/wsit6.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[80%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      Creating hierarchies of text and buttons with intention     
     </p>
      </div>
    </div>
  </div>


  <div id="organizing-data">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            ORGANIZING DATA
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Making information accessible
        </p>
        <p className="text-sm mt-6">
        The rights page was particularly challenging to design with the amount of information that had to be clear and understandable. There were lists of both federal and state legislation pertaining to surveillance, all of which targeted different aspects of surveillance.
        </p>
        <p className="text-sm mt-4">
        Thus, we decided to organise legislation by scenario AND specific state. This best allowed users to quickly find relevant legislation for their personal experience, as supposed to having to comb through a cumulative list of all legislation.        </p>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[2]"></div>
            <img
              src="/wsit7.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        A fraction of the content needed to be put on the “rights” page    
     </p>

      </div>
    </div>
    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit8.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Selecting a state to find relevant federal and state legislation      
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit9.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Example legislative results under one surveillance scenario      
        </p>

      <div className="group relative w-full md:ml-auto mt-12">
            <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
            <img
              src="/wsit10.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
            />
        </div>

      <p className="text-xs mt-4 text-subtitle text-center">
      The case of having no relevant legislation     
     </p>

     <div className="w-[55%] mx-auto">

      <p className="text-2xl mt-12"> 
      More data organization
      </p>
      <p className="text-sm mt-6">The database of 250+ cases needed to be better than a simple spreadsheet. This meant translating rows into dynamic, searchable cards and designing a standard template for individual cases.
      </p>
      <p className="text-sm mt-4">
       This was the most significant portion of the tool, and thus required significant attention to make sure it was a database easy navigable by all types of workers.
      </p>
    </div>
    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit11.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        The final searchable database format. <span className="italic">Note that software development limitations and concerns over copyright of images led to significant design limitations.</span>
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit12.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Individual page template for each perpetrating company     
        </p>

        
  
  </div>

  <div id="pilot-studies">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            PILOT STUDIES
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    <div className="w-[55%] mx-auto">

      <p className="text-2xl mt-10"> 
      Iterating on the site
      </p>
      <p className="text-sm mt-6">
      Over the course of two weeks, we conducted 8 pilot study interviews. Four interviews were with HCI/Security and Privacy researchers (at varying levels REU to postdoc), and the other half were with HCI researchers with various research focuses (worker advocacy, critical HCI, algorithmic harms, and tools for engaging with the physical world).      </p>
      <p className="text-sm mt-4">
      From the two weeks of interviews, there were a few major takeaways on ways in which the site needed to be improved.
      </p>
    </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        More human
        </p>
        <p className="text-sm mt-6">
        Interviewees felt the information was presented in a more sterile, research-oriented way than was necessary. They wanted to see a divergence away from this tone to one that centered apolitical but true information, seeing our job as developers of this tool to be honest with workers about their circumstances and avenues for change. 
        </p>
        <p className="text-sm mt-4">
          Similarly, they felt that the protoype's hero section was harsh, discomforting and confusing. While I had created the design with the intention of intensity, I veered too far from accessibility of the user.
      </p>
      </div>
      
      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[2]"></div>
            <img
              src="/wsit13.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      A confusing, intimidating first-prototype hero page
     </p>

      </div>
    </div>
    <div className="w-[55%] mx-auto">

      <p className="text-2xl mt-10"> 
      Center workers more prominently
      </p>
      <p className="text-sm mt-6">
        In alignment with the previous overarching takeaway, the interviewees felt the need for workers to be centered more prominently by the site. Many voiced confusion over who the intended audience for this site was. This led us to reframe our approach, continually asking ourselves in revisions and iterations of the site: what are workers getting out of this? Through our improvements, we clarified and solidified our worker-centered approach.
        </p>
    </div>
    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit14.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Updated hero page based on feedback from preliminary pilot studies     
        </p>


  </div>
  <div id="finish-line">
  <div className="question flex items-center gap-4 mb-6">
          <p className="font-mono text-subtitle text-sm">
            FINISH LINE
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    <div className="w-[55%] mx-auto">

      <p className="text-2xl mt-10"> 
      Completing Screens
      </p>
      <p className="text-sm mt-6">
      Other screens received less scrutiny and experienced more minor visual and content adjustments. The design of each page worked circularly, being dependent on the precedent of pages before, but with the possibility to still modify past designs.
      </p>
    </div>
    
   
    <div className="group relative w-full md:ml-auto mt-16">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit15.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        About page detailing the taxonomy and the process of creating the database and sifting the information
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit16.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Navigation bar on non-home pages     
        </p>

        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit17.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs w-[55%] mx-auto mt-4 text-subtitle text-left">
        Take Action page providing both quick tips and full pages for long-term strategies. Following the existing language, this was difficult trying to balance both resources in one page   
        </p>
      
        <div className="group relative w-full md:ml-auto mt-12">
              <div className="rounded-xs bg-[#5E0000] aspect-[2.2]"></div>
              <img
                src="/wsit18.png"
                alt="Workplace Surveillance Tracker"
                className="absolute inset-0 m-auto h-[85%] w-[65%] object-contain"
              />
          </div>
        <p className="text-xs mt-4 text-subtitle text-center">
        Page for submitting a personal incident     
        </p>
  </div>

  <div id="now">
  <div className="question flex items-center gap-4 mb-6 mt-10">
          <p className="font-mono text-subtitle text-sm">
            NOW
          </p>
          <div className="h-[0.5px] bg-subtitle flex-1"></div>
    </div>
    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Continuing research
        </p>
        <p className="text-sm mt-6">
        While the design is complete, my mentor, Cella Sum, is still completing work on the WSIT. In March, she is conducting a CMU workshop of workers, advocates, academics, and privacy and policy experts to further the iteration process, focusing on content to modify and other features to emphasize.
        </p>
      </div>
      
      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[1.5]"></div>
            <img
              src="/wsit19.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      Presenting our research at the HCII summer poster session
     </p>
      </div>
    </div>

    {/* Two-column layout */}
    <div className="flex justify-between gap-20 mt-10">

      {/* LEFT SIDE */}
      <div className="w-[50%]">
        <p className="text-2xl"> 
        Deployment: coming soon
        </p>
        <p className="text-sm mt-6">
        The domain has already been purchased, and the website is soon to be deployed.        
        </p>
        <p className="text-sm mt-4">
        World of this tool has already been spread around to leaders of workers groups and grassroots groups fighting surveillance due to efforts of the lab and collaborative efforts between CS and said groups. Once online, WSIT will be a resource for those studying, fighting, and/or experiencing workplace surveillance and contibute to a greater momentum of change.       
        </p>
      </div>
      
      {/* RIGHT SIDE */}
      <div className="w-[50%]">
      <div className="group relative w-full md:ml-auto">
            <div className="rounded-xs bg-grey aspect-[2]"></div>
            <img
              src="/wsit20.png"
              alt="Workplace Surveillance Tracker"
              className="absolute inset-0 m-auto h-[85%] w-[75%] object-contain"
            />
        </div>
        <p className="text-xs mt-4 text-subtitle text-center">
      My team! Cella Sum and Morgan McErlean
     </p>
      </div>
    </div>
    
  </div>
  

    <Link
  href="/yaleims"
  className="text-right block text-sm text-subtitle hover:text-black transition-colors font-mono"
>
  NEXT CASE STUDY →
</Link>

  </div>
  </div>

</div>
  );
}