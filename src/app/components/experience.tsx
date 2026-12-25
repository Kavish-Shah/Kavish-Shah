"use client";

import React, { useState } from "react";
import Box from "./experience-box";
import { ChevronDown } from "lucide-react";

export default function Experience() {
  const [showArchive, setShowArchive] = useState(false);

  return (
    <div className="flex flex-col items-center px-4 space-y-4 md:space-y-6">
      
      {/* Featured / Engineering & Leadership Roles */}
      <div className="w-full flex flex-col gap-4">
        <Box
          period="June 2026 - Sep 2026"
          role="Asset Systems Engineering Intern"
          company="Irvine Ranch Water District"
          companyLink="https://www.irwd.com"
          description="Improved equipment reliability across 90+ mechanical assets through maintenance procedures, control panel troubleshooting, and asset health dashboards."
          bullets={[
            "Created preventative maintenance procedures for pump stations and motor control systems, increasing equipment uptime and reliability across 90+ newly commissioned and legacy mechanical assets.",
            "Executed hardware failure analysis and troubleshot PLC/PC control panels using Structured Text (ST) and Ladder Logic to clear 5 critical sludge system faults.",
            "Built interactive Power BI and Excel dashboards to track asset health, identifying bottlenecks in ~200 work order completions.",
            "Audited the IBM Maximo EAM and SCADA database, standardizing operational hierarchies to improve tracking reliability.",
            "Maintained technical design documentation and O&M manuals, reducing Biosolids maintenance turnaround times by 15%."
          ]}
          technologies={["Preventative Maintenance", "Failure Analysis", "PLC", "Structured Text", "Ladder Logic", "IBM Maximo", "SCADA", "Power BI", "Excel"]}
          logo="/irwd-new-logo.jpg"
          cleanLogo={true}
        />

        <Box
          period="Feb 2026 - Present"
          role="Robotics & Machine Learning Researcher"
          company="WING Lab, UCLA Electrical Engineering"
          companyLink="https://metro.cs.ucla.edu/"
          description="Researching how Vision-Language-Action robot policies hide joint wear, and building an edge-AI observer to track joint angles."
          bullets={[
            "Engineered an edge-AI observer using a Raspberry Pi and Coral TPU to track joint angles at 30+ fps with <0.5° precision.",
            "Investigating how Vision-Language-Action policies mask joint wear, simulating 8° of hidden deterioration before failure.",
            "Fine-tuned MolmoAct2 models and wrote Python fault-injection wrappers to benchmark 300+ simulation episodes exposing critical blind spots in proprioceptive sensors."
          ]}
          technologies={["Python", "Vision-Language-Action Models", "MolmoAct2", "Edge AI", "Raspberry Pi", "Coral TPU", "Robotics Simulation"]}
          logo="/winglab-logo.png"
        />

        <Box
          period="Oct 2025 - Present"
          role="Director of Recruitment"
          company="Bruin Strategy Network"
          companyLink="https://www.bruinstrategy.org/"
          description="Leading consulting engagements with Fortune 500 med-tech clients, directing recruitment for 400+ prospective candidates, and building a custom Applicant Tracking System."
          bullets={[
            "Led consulting engagements with Fortune 500 med-tech clients, including Dexcom, delivering strategic recommendations on AI diagnostic market entry, global regulatory policies, and FDA guidelines.",
            "Architected a custom Applicant Tracking System from the ground up, reducing applicant processing time by 50%.",
            "Recruited through a <3% acceptance rate and will direct the upcoming recruitment cycle for 400+ prospective candidates."
          ]}
          technologies={["Strategic Consulting", "Market Entry", "FDA Guidelines", "Applicant Tracking System", "Recruitment Operations", "Leadership"]}
          logo="/Bruinstratnewlogo.png"
          secondaryLogo="/dexcom_logo.jpeg"
        />

        <Box
          period="July 2025 - Sep 2025"
          role="FullStack Developer Intern"
          company="AvantGarde Ventures"
          companyLink="https://www.bizprofile.net/ca/lake-forest/avant-garde-ventures-inc"
          description="Engineered a full-stack web app for real-time inventory and resource tracking, increasing client workflow efficiency by 30%."
          bullets={[
            "Increased client workflow efficiency by 30% by engineering a full-stack web app (Azure, Next.js, Supabase, Tailwind) for real-time inventory and resource tracking.",
            "Designed an intuitive front-end and secure backend architecture, allowing the platform to scale across diverse industries.",
            "Streamlined project lifecycles and version control across a 5-person development team using Git and capability modeling."
          ]}
          technologies={["Azure", "Next.js", "Supabase", "Tailwind CSS", "Git", "Capability Modeling"]}
          logo="/avantgardeventures_logo.jpeg"
        />

      </div>

      {/* Accordion Toggle for Archive / Other Experiences */}
      <div className="w-full pt-4 flex flex-col items-center">
        <button
          onClick={() => setShowArchive(!showArchive)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-gray-300 hover:text-cyan-300 border border-slate-800/80 hover:border-cyan-500/20 backdrop-blur-sm text-xs font-bold font-quicksand transition-all shadow-md focus:outline-none"
        >
          <span>{showArchive ? "Hide Older Experiences" : "View Archive / Other History"}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showArchive ? "rotate-180 text-cyan-400" : ""}`} />
        </button>

        {/* Expandable Archive Container */}
        <div className={`w-full grid transition-all duration-300 ease-in-out ${showArchive ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 h-0 overflow-hidden"}`}>
          <div className="overflow-hidden flex flex-col gap-4">
            <Box
              period="2020 - Sep 2025"
              role="Technology Class Founder"
              company="Ektaa Center"
              companyLink="https://actaonline.org/profile/ektaa-center/"
              description="Founded digital literacy classes for seniors, dedicating 150+ hours to educate 60+ adults over 4 years."
              bullets={[
                "Founded a class for seniors expanding tech literacy during the pandemic, dedicating 150+ hours to educate 60+ adults.",
                "Led youth and adult volunteers over 4 years, managing class schedules and digital curriculum design.",
                "Covered digital topics ranging from basic mobile navigation to advanced AI/ChatGPT applications."
              ]}
              technologies={["Community Outreach", "Leadership", "Teaching"]}
              logo="/ektaa_center.jpeg"
            />

            <Box
              period="May 2025 - Sep 2025"
              role="Mathematics Tutor"
              company="Carone STEM Academy"
              companyLink="https://www.caroneacademy.com/about"
              description="Taught Algebra, Geometry, and Calculus to intermediate and high school students."
              bullets={[
                "Taught multiple students in mathematics topics like Algebra 1, Geometry, Pre-Calculus, and Calculus.",
                "Tailored educational methods to match individual student learning styles and grade levels."
              ]}
              technologies={["Mathematics", "Teaching", "Communication"]}
              logo="/caronestemacademy.png"
            />

            <Box
              period="June 2024 - Sep 2024"
              role="Cook & Cashier"
              company="Curry Pizza House"
              companyLink="https://currypizzahouse.com/locations/lake-forest/"
              description="Worked 100+ hours in kitchen/cashier roles and redesigned storage layouts to improve efficiency by 20%."
              bullets={[
                "Worked 100+ hours as a cook, waiter, and cashier primarily during high-volume dinner rushes.",
                "Redesigned the supply storage layout, optimizing boxing and storage efficiency by 20%."
              ]}
              technologies={["Boxing", "Customer Service", "Time Management"]}
              logo="/Curry-Pizza-House-logo.png"
            />

            <Box
              period="May 2023 - August 2023"
              role="Front-End Development Intern"
              company="RentFul"
              description="Designed interactive forms using the T3 stack and built a pipeline to route requests for 50+ users and managers."
              bullets={[
                "Leveraged the T3 stack (Next.js, TypeScript, Tailwind CSS, tRPC) to create interactive web forms connecting landlords and tenants, reducing application processing time.",
                "Partnered with the early-stage founding team, including the CEO and CFO, in weekly meetings to design UI wireframes.",
                "Engineered a centralized data pipeline to route service requests and synchronize information for 50+ users and managers."
              ]}
              technologies={["TypeScript", "Next.js", "Prisma", "NextAuth.js", "Tailwind CSS", "tRPC"]}
              logo="/rentful.avif"
            />

            <Box
              period="Sep 2022 - June 2023"
              role="Math & Reading Assistant"
              company="Kumon Math & Reading Center"
              companyLink="https://www.kumon.com/"
              description="Guided early-education students in mathematics and reading foundations, graded student worksheets, and monitored progress."
              bullets={[
                "Instructed elementary and middle school students in fundamental mathematics operations and reading comprehension skills.",
                "Graded daily worksheets and tests, providing constructive feedback to improve student understanding and learning outcomes.",
                "Monitored student progress data and collaborated with the Center Director to adjust customized learning plans."
              ]}
              technologies={["Tutoring", "Mathematics", "Reading", "Progress Tracking", "Communication"]}
              logo="/kumonlogo.png"
            />
          </div>
        </div>
      </div>

    </div>
  );
}