"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
    ChevronDown, 
    GraduationCap, 
    TrendingUp, 
    Briefcase, 
    Home, 
    Users, 
    BookOpen, 
    Utensils,
    Zap,
    LucideIcon
} from "lucide-react";

type ExperienceBoxProps = {
    role: string;
    company: string;
    companyLink?: string;
    period: string;
    description: string;
    technologies: string[];
    bullets?: string[];
    logo?: string;
    secondaryLogo?: string;
    icon?: string;
    cleanLogo?: boolean;
}

const iconMap: Record<string, LucideIcon> = {
    research: GraduationCap,
    strategy: TrendingUp,
    internship: Briefcase,
    rentful: Home,
    ektaa: Users,
    tutor: BookOpen,
    cook: Utensils,
    utility: Zap,
};

export default function Box({ role, company, companyLink, period, description, technologies, bullets, logo, secondaryLogo, icon, cleanLogo }: ExperienceBoxProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const IconComponent = icon && iconMap[icon] ? iconMap[icon] : Briefcase;

    return (
        <div className="w-full flex flex-col xl:flex-row items-start gap-4 p-4 rounded-2xl bg-black/40 md:bg-transparent md:hover:bg-black/40 hover:backdrop-blur-lg hover:backdrop-saturate-150 hover:shadow-[0_0_10px_theme(colors.cyan.300/15)] border border-transparent transition-all duration-300 group">
            {/* Column 1: Timeline dot & vertical connector line (hidden while the card is stacked, visible from xl up) */}
            <div className="hidden xl:flex xl:w-6 flex-shrink-0 flex-col items-center self-stretch">
                <div className="relative flex flex-col items-center h-full">
                    {/* The Dot */}
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mt-2 shadow-[0_0_8px_theme(colors.cyan.400)] group-hover:bg-purple-400 group-hover:shadow-[0_0_8px_theme(colors.purple.400)] transition-all duration-300 flex-shrink-0" />
                    {/* Vertical line running down */}
                    <div className="w-[1.5px] flex-1 bg-gradient-to-b from-cyan-400/40 via-cyan-400/10 to-transparent min-h-12 mt-2 group-hover:from-purple-400/40 transition-colors duration-300" />
                </div>
            </div>

            {/* Column 2: Logo Card (full width while stacked, w-40 from xl up) */}
            <div className="flex-none w-full xl:w-40 flex flex-col gap-2">
                <div className={`relative w-full rounded-xl transition-all duration-300 overflow-hidden flex items-center justify-center text-cyan-400 group-hover:text-purple-300 shadow-[0_0_15px_rgba(6,182,212,0.05)] ${
                    logo 
                        ? cleanLogo 
                            ? "bg-transparent" 
                            : "border border-white bg-white" 
                        : "border border-cyan-800/20 bg-cyan-950/20 group-hover:border-cyan-500/30 group-hover:bg-cyan-950/30"
                } ${secondaryLogo ? "h-16" : "h-24"}`}>
                    {logo ? (
                        <Image 
                            src={logo}
                            alt={`${company} logo`}
                            fill
                            className={cleanLogo ? "object-cover" : "object-contain"}
                            sizes="(max-width: 768px) 100vw, (max-width: 1279px) 40vw, 160px"
                        />
                    ) : (
                        <IconComponent className="w-8 h-8" />
                    )}
                </div>

                {/* Secondary Logo (e.g. Dexcom logo under Bruin Strategy) */}
                {secondaryLogo && (
                    <div className="flex flex-col items-center xl:items-start gap-1">
                        <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold font-quicksand">Clients</span>
                        <div className="relative h-12 w-12 bg-white rounded border border-cyan-800/20 overflow-hidden flex items-center justify-center">
                            <Image 
                                src={secondaryLogo}
                                alt="Partner/Client logo"
                                fill
                                className="object-contain"
                                sizes="48px"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Column 3: Right side content */}
            <div className="flex-1 flex flex-col justify-between">
                <div className="mb-2">
                    {/* Role */}
                    <h3 className="font-quicksand text-gray-200 font-bold text-lg leading-snug">
                        {role}
                    </h3>
                    {/* Company / Organization */}
                    <div className="font-quicksand text-sm font-medium mt-0.5">
                        {companyLink ? (
                            <Link 
                                href={companyLink} 
                                target="_blank" 
                                className="text-sky-300 hover:text-purple-300 transition-colors"
                            >
                                {company}
                            </Link>
                        ) : (
                            <span className="text-sky-300">{company}</span>
                        )}
                    </div>
                    {/* Standardized Date */}
                    <div className="mt-1 text-xs font-semibold text-gray-400 font-quicksand">
                        {period}
                    </div>
                </div>

                <p className="font-quicksand text-gray-300 text-sm leading-relaxed">
                    {description}
                </p>

                {/* Expandable details / bullet points */}
                {bullets && bullets.length > 0 && (
                    <div className="mt-3">
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors focus:outline-none"
                        >
                            <span>{isExpanded ? "Hide Details" : "Read Achievements"}</span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180 text-cyan-300" : ""}`} />
                        </button>

                        <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"}`}>
                            <div className="overflow-hidden">
                                <ul className="list-disc pl-4 space-y-1.5 text-xs font-quicksand text-gray-400 leading-relaxed border-l-2 border-cyan-950/80 pl-3">
                                    {bullets.map((bullet, idx) => (
                                        <li key={idx}>{bullet}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                <div className="font-quicksand text-xs text-sky-100 flex flex-wrap gap-1.5 mt-3">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="bg-sky-800 px-2 py-1 rounded-full text-xs"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}