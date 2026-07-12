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
          period="June 2026 – Present"
          role="Asset Systems Engineering Intern"
          company="Irvine Ranch Water District"
          companyLink="https://www.irwd.com"
          description="Created maintenance schedules for 50+ assets, cleaned up the EAM database to improve data access, and built Power BI dashboards from field testing measurements."
          bullets={[
            "Created preventive maintenance schedules and job plans for 50+ new and refurbished assets using manufacturer specs.",
            "Reorganized the Enterprise Asset Management (EAM) database and standardized document hierarchies, cutting file search times by 15%.",
            "Conducted field visits and equipment witness tests, building Power BI and Excel dashboards to track day-to-day performance."
          ]}
          technologies={["Asset Management", "EAM Database", "Power BI", "Excel", "Preventive Maintenance"]}
          logo="/irwd-new-logo.jpg"
          cleanLogo={true}
        />

        <Box
          period="Feb 2026 - Present"
          role="Undergraduate Researcher"
          company="VAST Lab, UCLA Electrical Engineering"
          companyLink="https://vast.cs.ucla.edu/"
          description="Investigating machine learning approaches to accelerate Boolean Satisfiability (SAT) solving processes at UCLA's VAST Lab."
          bullets={[
            "Investigating machine learning approaches to accelerate Boolean Satisfiability (SAT) solving processes.",
            "Benchmarked machine learning-enhanced solvers against traditional heuristic algorithms, creating Python scripts to parse performance data and identify computational bottlenecks.",
            "Focusing on foundational research and algorithmic integration required to optimize standard SAT solver performance."
          ]}
          technologies={["Python", "Machine Learning", "SAT Solvers", "Algorithmic Integration", "Data Analysis"]}
          logo="/VastLab.png"
        />

        <Box
          period="Oct 2025 - Present"
          role="Director of Recruitment"
          company="Bruin Strategy Network"
          companyLink="https://www.bruinstrategy.org/"
          description="Directing recruitment cycles for 400+ prospective candidates through a <3% acceptance rate and leading consulting engagements with Fortune 500 clients."
          bullets={[
            "Led consulting engagements with Fortune 500 med-tech clients, worked with Dexcom, delivering strategic recommendations on AI diagnostic market entry, global regulatory policies, and FDA guidelines.",
            "Recruited through a <3% acceptance rate and will direct the upcoming recruitment cycle for 400+ prospective candidates, managing a rigorous 3-week pipeline of resume screenings and multi-stage case interviews."
          ]}
          technologies={["Strategic Consulting", "Market Entry", "Recruitment Operations", "Leadership", "FDA Guidelines"]}
          logo="/Bruinstratnewlogo.png"
          secondaryLogo="/dexcom_logo.jpeg"
        />

        <Box
          period="July 2025 - Sep 2025"
          role="FullStack Developer Intern"
          company="AvantGarde Ventures"
          companyLink="https://www.bizprofile.net/ca/lake-forest/avant-garde-ventures-inc"
          description="Engineered ground-up enterprise resource tracking software, boosting workflow efficiency by 30% for a 5-person team."
          bullets={[
            "Engineered a ground-up enterprise resource tracking software utilizing Microsoft Azure, Next.js, Supabase, and Tailwind CSS, serving as the lead developer to support corporate clients.",
            "Developed responsive interfaces and backend systems in a virtual environment, increasing workflow efficiency by 30%.",
            "Applied capability modeling and Git collaboration to streamline project development lifecycles across a 5-person team."
          ]}
          technologies={["Capability Modelling", "Tailwind CSS", "TypeScript", "Next.js", "Supabase", "Tanstack Router"]}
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