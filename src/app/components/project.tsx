"use client";

import React, { useState } from "react";
import Link from "next/link";
import Box from "./project-box";
import { Cpu, Code } from "lucide-react";

type ProjectData = {
    title: string;
    link?: string;
    description: string;
    bullets: string[];
    technologies: string[];
    image?: string;
    images?: string[];
};

export default function Project() {
    const [activeCategory, setActiveCategory] = useState<"software" | "hardware">("hardware");

    const softwareProjects: ProjectData[] = [
        {
            title: "Personal Portfolio Website",
            link: "https://github.com/Kavish-Shah/Kavish-Shah",
            description: "Designed and built this responsive developer portfolio website, featuring interactive widgets, bento layouts, and modern glassmorphic designs.",
            bullets: [
                "Programmed in Next.js 15, React, and TypeScript with styling driven by a tailwind-based modern design system.",
                "Designed a custom bento grid and modular photo stacks for the Hobbies section, enhancing visual interactivity.",
                "Configured a responsive two-column layout that shifts into a mobile-friendly stack with adaptive routing tabs."
            ],
            technologies: ["React", "Tailwind CSS", "TypeScript", "Next.js", "Vercel"],
            image: "/website.png"
        },
        {
            title: "Smile Bright Initiative Website",
            description: "Co-founded a nonprofit to educate and provide dental hygiene resources to underprivileged children in India, designing a multilingual website.",
            bullets: [
                "Designed a website accessible in multiple languages to maximize global outreach using a combination of WordPress and Bluehost.",
                "Impacted hundreds of children through outreach collaborations with schools, dentists, and local health organizations.",
                "Managed fundraising operations and resource coordination for dental hygiene kits distributed to rural communities."
            ],
            technologies: ["WordPress", "Bluehost", "Community Service", "Web Design"],
            image: "/smilebright.jpg"
        },
        {
            title: "Stock Market Analysis Tool",
            link: "https://github.com/Kavish-Shah/Stock-Market-Screener",
            description: "Developed a command-line application reliant on financial APIs to recommend stocks to buy during recessions and for long-term growth.",
            bullets: [
                "Integrated Polygon.io & Yahoo Finance APIs using Python request libraries to pull real-time and historical market data.",
                "Utilized Pandas and NumPy to execute statistical analysis of stock metrics and identify growth trends.",
                "Parsed financial web pages using Beautiful Soup to supplement API data with qualitative analyst recommendations."
            ],
            technologies: ["Python", "Pandas", "Beautiful Soup", "API Integration", "Financial Analysis"],
            image: "/momentum.png"
        }
    ];

    const hardwareProjects: ProjectData[] = [
        {
            title: "BMES Pulse Oximeter",
            description: "Designed and fabricated a prototype pulse oximeter for real-time digital monitoring of heart rate and oxygen saturation.",
            bullets: [
                "Designed and fabricated a breadboard prototype pulse oximeter utilizing C++ for embedded systems programming and Arduino microcontrollers.",
                "Executed complex analog circuit design to integrate infrared and red optical sensors, filtering and amplifying signals to monitor metrics within 5% precision.",
                "Applied digital signal processing (DSP) techniques in C++ to filter ambient light and motion noise from photoplethysmogram (PPG) waveforms, stabilizing outputs."
            ],
            technologies: ["C++", "Arduino", "Embedded Systems", "Circuit Design", "Signal Processing"],
            images: [
                "/BMES Front Image.png",
                "/BMES Output.png",
                "/BMES CAD 1.png",
                "/BMES CAD 2.png",
                "/BMES PCB Picture 1.jpeg",
                "/BMES PCB Picture 2.jpeg",
                "/BMES PCB 3.png"
            ]
        },
        {
            title: "Creative Labs Oscillating Fan & PCB",
            description: "Developed control circuitry and custom printed circuit boards (PCBs) for an oscillating desktop fan with temperature-triggered modes.",
            bullets: [
                "Developed the control circuitry for an oscillating fan with multiple speed modes and a custom two-button tactile user interface.",
                "Handled the complete electrical design workflow, from initial breadboard prototyping and circuit validation to custom KiCad PCB layout.",
                "Designed and assembled custom KiCad PCBs with optimal trace routing, soldering surface mount (SMD) components, and assisted with 3D-printing the mechanical enclosures."
            ],
            technologies: ["KiCAD", "PCB Design", "Soldering", "Circuit Design", "3D Printing"],
            images: [
                "/Creative labs Front.jpeg",
                "/Creative Labs Deconstructed.jpeg",
                "/Creative Labs PCB.png",
                "/Creative Labs Circuit.png",
                "/Creative Labs Intial Sketches.png"
            ]
        },
        {
            title: "DryPOD (Ideahacks)",
            description: "Engineered an IoT-enabled smart moisture-sensing storage pod to prevent humidity damage in medical and electronic devices.",
            bullets: [
                "Co-developed a smart storage pod prototype featuring real-time environmental telemetry (relative humidity, temperature, pressure).",
                "Integrated ESP32 microcontrollers with custom sensor breakout boards to upload readings to a real-time web dashboard.",
                "Designed active humidity mitigation circuits consisting of miniature exhaust systems and desiccant regeneration modules."
            ],
            technologies: ["ESP32", "IoT", "Circuit Design", "SolidWorks", "Sensor Integration", "Embedded C++"],
            images: [
                "/Drypod Finished.jpeg",
                "/DryPod Overall Photo.jpeg",
                "/Drypod Inside Image.jpg",
                "/DryPod Circuit Full Image.jpg",
                "/DryPod UI.png",
                "/DryPod Circuit Sketch.jpeg"
            ]
        }
    ];

    const activeProjects = activeCategory === "software" ? softwareProjects : hardwareProjects;

    return (
        <div className="flex flex-col px-4 items-center space-y-6">
            {/* Category Toggle Switch */}
            <div className="relative flex p-1 bg-slate-950/60 border border-slate-900 rounded-full backdrop-blur-md w-72 max-w-full">
                <div 
                    className="absolute top-1 bottom-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full transition-all duration-300 ease-out shadow-[0_0_8px_rgba(6,182,212,0.1)]"
                    style={{
                        left: activeCategory === "hardware" ? "4px" : "50%",
                        width: "calc(50% - 4px)"
                    }}
                />
                
                <button
                    onClick={() => setActiveCategory("hardware")}
                    className={`flex-1 z-10 flex items-center justify-center gap-2 py-2 text-xs font-bold font-quicksand transition-colors duration-300 rounded-full focus:outline-none ${activeCategory === "hardware" ? "text-cyan-300" : "text-gray-400 hover:text-gray-200"}`}
                >
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Hardware</span>
                </button>
                
                <button
                    onClick={() => setActiveCategory("software")}
                    className={`flex-1 z-10 flex items-center justify-center gap-2 py-2 text-xs font-bold font-quicksand transition-colors duration-300 rounded-full focus:outline-none ${activeCategory === "software" ? "text-cyan-300" : "text-gray-400 hover:text-gray-200"}`}
                >
                    <Code className="w-3.5 h-3.5" />
                    <span>Software</span>
                </button>
            </div>

            {/* Projects list */}
            <div className="w-full flex flex-col gap-4">
                {activeProjects.map((project) => (
                    <Box
                        key={project.title}
                        image={project.image}
                        images={project.images}
                        title={
                            project.link ? (
                                <Link 
                                    href={project.link} 
                                    target="_blank" 
                                    className="text-sky-300 md:hover:text-purple-300 transition-colors inline-flex items-center gap-1"
                                >
                                    {project.title}
                                </Link>
                            ) : (
                                <span>{project.title}</span>
                            )
                        }
                        description={project.description}
                        bullets={project.bullets}
                        technologies={project.technologies}
                    />
                ))}
            </div>
        </div>
    );
}