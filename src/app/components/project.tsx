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
    mediaNotes?: Record<string, string>;
    videosWithSound?: string[];
};

export default function Project() {
    const [activeCategory, setActiveCategory] = useState<"software" | "hardware">("hardware");

    const softwareProjects: ProjectData[] = [
        {
            title: "Bruin Strategy Network Applicant Tracking System",
            description: "Built a full-stack recruitment platform that has handled 800+ applicants over 2 recruitment cycles, cutting processing time by 50%.",
            bullets: [
                "Built role-based admin and grader accounts with real-time syncing across written reviews, coffee chats, group interviews, and offers.",
                "Engineered a dual-grader assignment algorithm that balances workloads and varies grader pairs.",
                "Developed a bias calibration model that adjusts for harsh and lenient graders by comparing scores on the same applicants.",
                "Automated application intake, event attendance, and interview scheduling through Google Forms integrations."
            ],
            technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
            images: [
                "/bsn-ats-dashboard.png",
                "/bsn-ats-grading.png",
                "/bsn-ats-analytics.png",
                "/bsn-ats-database.png"
            ]
        },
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
            title: "Real-Time FPGA Audio Spectrum Analyzer",
            link: "https://github.com/Kavish-Shah/audio-dsp-fpga",
            description: "Built an audio spectrum analyzer entirely in FPGA logic, with no processor, that streams music over USB and draws its frequencies live on an HDMI display.",
            bullets: [
                "Designed a 512-point fixed-point FFT in SystemVerilog on a Tang Nano 20K that processes each frame in 0.26 ms using only 4 hardware multipliers.",
                "Streamed audio from a laptop over a 1 Mbaud USB serial link and drew 64 live frequency bars at 640×480, updating about 82 times a second.",
                "Connected the 27 MHz audio and 25.2 MHz video clock domains safely with a Gray-code asynchronous FIFO.",
                "Verified the design bit-exact against a Python golden model with 14 cocotb tests, and met timing on all clocks using 11% of the FPGA's logic."
            ],
            technologies: ["SystemVerilog", "FPGA", "Digital Signal Processing", "FFT", "HDMI", "Python", "cocotb"],
            images: [
                "/fpga-spectrum-live.jpg",
                "/fpga-demo.mp4",
                "/fpga-test-bars.jpg",
                "/fpga-color-bars.jpg"
            ],
            videosWithSound: ["/fpga-demo.mp4"]
        },
        {
            title: "BMES Pulse Oximeter",
            description: "Designed and fabricated a pulse oximeter, from KiCAD schematics and signal filtering to embedded software and a 3D-printed enclosure.",
            bullets: [
                "Designed and fabricated a pulse oximeter, utilizing C++ for embedded software, firmware, and Arduino for data processing.",
                "Executed complex KiCAD electrical schematics with an op-amp transimpedance amplifier and low-pass filter to strip noise.",
                "Employed rapid prototyping for a custom 3D-printed CAD enclosure featuring a print-in-place hinge and power port cutouts.",
                "Applied digital signal processing techniques to filter waveform noise, testing RF/digital hardware within 5% precision."
            ],
            technologies: ["C++", "Arduino", "KiCAD", "Circuit Design", "Signal Processing", "CAD", "3D Printing"],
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
            description: "Developed the controls, firmware, and custom PCBs for an oscillating fan with programmable modes and temperature triggers.",
            bullets: [
                "Developed robust controls and firmware for an oscillating fan featuring multiple programmable modes of operation.",
                "Programmed a responsive two-button user interface for setting custom temperature triggers to actively control fan speed.",
                "Handled the comprehensive electrical design from initial breadboarding and manual soldering to custom KiCAD PCBAs.",
                "Assisted with the precision 3D printing of mechanical CAD enclosures to securely house physical electrical components."
            ],
            technologies: ["Firmware", "KiCAD", "PCB Design", "Soldering", "Circuit Design", "3D Printing"],
            images: [
                "/Creative labs Front.jpeg",
                "/Creative Labs Deconstructed.jpeg",
                "/Creative Labs PCB.png",
                "/Creative Labs Circuit.png",
                "/Creative Labs Intial Sketches.png"
            ]
        },
        {
            title: "Autonomous Rover & Claw",
            description: "Designed and built an autonomous rover with a claw for UCLA's Engineering 1AR design course.",
            bullets: [
                "Designed the rover to drive a straightaway, avoid obstacles, locate a target object, and move it to a set location without a driver.",
                "Took the design from SolidWorks CAD to a physical build using laser-cut and 3D-printed parts.",
                "Combined Arduino programming in C++ with motor, servo, and sensor wiring to bring the mechanical, electrical, and software sides together.",
                "Followed the full engineering design process, from a practice rover and preliminary design review to a final obstacle-course competition."
            ],
            technologies: ["Arduino", "C++", "SolidWorks", "3D Printing", "Laser Cutting", "Sensor Integration"],
            images: [
                "/rover-claw.jpg",
                "/rover-course.mp4",
                "/rover-wiring.jpg",
                "/rover-motor-driver.jpg",
                "/rover-workspace.jpg",
                "/rover-circuit.png",
                "/rover-team.jpg"
            ],
            mediaNotes: { "/rover-course.mp4": "8x speed" }
        },
        {
            title: "Smart Plant Watering System",
            description: "Built a smart watering system that tracks soil moisture and lets us water houseplants from anywhere, so they stay healthy even while the family is traveling.",
            bullets: [
                "Set up a Raspberry Pi as the central hub running an MQTT broker, with a Pico W that reads soil moisture and controls a relay and water pump.",
                "Built a Next.js and Neon dashboard, deployed on Vercel, to water the plants remotely.",
                "Debugged across hardware, firmware, networking, and deployment by isolating one variable at a time, including a router that had reassigned the Pi's IP address and a relay that only released once its pin was switched from output back to input."
            ],
            technologies: ["Raspberry Pi", "Pico W", "MQTT", "Soil Moisture Sensing", "Next.js", "Neon", "Vercel"],
            images: [
                "/garden-main.jpg",
                "/garden-deconstructed.jpg",
                "/garden-ui.jpg",
                "/garden-video.mp4",
                "/garden-final.jpg"
            ]
        },
        {
            title: "DryPOD (Ideahacks)",
            description: "Prototyped an IoT laundry monitoring system that sends real-time status to a progressive web app and triggers a physical alert.",
            bullets: [
                "Prototyped an IoT laundry monitoring system integrating an ESP32 microcontroller, accelerometers, and sensors.",
                "Resolved critical voltage regulation by managing 3.3V and 5V power rails with LDO regulators for the ESP and successfully mapping I2C communication lines within a limited 36-hour timeframe.",
                "Transmitted real-time operational status and device security telemetry over Wi-Fi directly to a progressive web app.",
                "Designed a 3D-printed mechanical enclosure using AutoCAD and wired an audio amplifier, potentiometer, and speaker to trigger a physical alert system."
            ],
            technologies: ["ESP32", "IoT", "I2C", "Voltage Regulation", "Sensor Integration", "AutoCAD", "3D Printing"],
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
                        mediaNotes={project.mediaNotes}
                        videosWithSound={project.videosWithSound}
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