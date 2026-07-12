"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, ExternalLink, Sparkles, Download, X } from "lucide-react";

type ProjectBoxProps = {
    image?: string;
    images?: string[];
    title: React.ReactNode;
    description: string;
    technologies: string[];
    bullets?: string[];
}

export default function Box({ image, images, title, description, technologies, bullets }: ProjectBoxProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [lightboxImage, setLightboxImage] = useState<string | null>(null);

    const hasImages = !!(images && images.length > 0);

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isAnimating || !images || images.length <= 1) return;
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
            setIsAnimating(false);
        }, 350);
    };

    const getStackSlice = () => {
        if (!images || images.length === 0) return [];
        const slice = [];
        const count = Math.min(images.length, 3);
        // Returns [bottom, middle, top]
        for (let i = count - 1; i >= 0; i--) {
            const idx = (currentIndex + i) % images.length;
            slice.push({
                src: images[idx],
                level: i, // 0 is top, 1 is middle, 2 is bottom
                index: idx
            });
        }
        return slice;
    };

    useEffect(() => {
        if (!lightboxImage) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightboxImage(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [lightboxImage]);

    return (
        <div className="w-full flex flex-col md:flex-row items-start gap-4 p-4 rounded-2xl bg-black/40 md:bg-transparent md:hover:bg-black/40 hover:backdrop-blur-lg hover:backdrop-saturate-150 hover:shadow-[0_0_10px_theme(colors.cyan.300/15)] border border-transparent transition-all duration-300 group relative">
            {/* Column 1: Empty spacer to match the timeline width on desktop */}
            <div className="hidden md:block md:w-6 flex-shrink-0" />

            {/* Column 2: Project Image or Interactive Stack */}
            <div className={`flex-none w-full flex items-center justify-center ${hasImages ? "md:w-56" : "md:w-40"}`}>
                {hasImages ? (
                    <div className="relative w-full h-60 md:h-40 flex items-center justify-center min-h-[240px] md:min-h-0 py-2">
                        {getStackSlice().map((item) => {
                            let transformClass = "";
                            let zIndexClass = "";
                            let opacityClass = "opacity-100";

                            if (item.level === 0) {
                                // Top card
                                zIndexClass = "z-30";
                                transformClass = isAnimating
                                    ? "translate-x-[110%] rotate-12 opacity-0 scale-95 pointer-events-none"
                                    : "translate-x-0 rotate-1 group-hover:rotate-0 hover:scale-102 cursor-pointer";
                            } else if (item.level === 1) {
                                // Middle card
                                zIndexClass = "z-20";
                                transformClass = "translate-y-1 translate-x-1 -rotate-2 scale-98";
                            } else {
                                // Bottom card
                                zIndexClass = "z-10";
                                transformClass = "translate-y-2 -translate-x-1 rotate-2 scale-95";
                            }

                            return (
                                <div
                                    key={item.index}
                                    className={`absolute w-[90%] md:w-[96%] max-w-[260px] md:max-w-none h-[96%] transition-all duration-300 ease-out ${zIndexClass} ${transformClass} ${opacityClass}`}
                                    onClick={item.level === 0 ? handleNext : undefined}
                                >
                                    {/* Polaroid-style Card Frame */}
                                    <div className="w-full h-full bg-slate-900 border border-slate-800/80 p-1 pb-3.5 rounded-xl shadow-xl flex flex-col relative">
                                        <div className="relative flex-1 w-full rounded-lg overflow-hidden bg-black/40 border border-slate-850">
                                            <Image
                                                src={item.src}
                                                alt={`Project image ${item.index + 1}`}
                                                fill
                                                sizes="(max-width: 768px) 300px, 224px"
                                                className="object-cover"
                                                priority={item.level === 0}
                                            />
                                            {/* Zoom click zone in top-right */}
                                            {item.level === 0 && (
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setLightboxImage(item.src);
                                                    }}
                                                    className="absolute top-1.5 right-1.5 p-1 bg-black/75 hover:bg-black/90 text-white rounded-full border border-slate-800 transition-colors z-40 shadow-md"
                                                    title="Zoom Image"
                                                >
                                                    <Sparkles className="w-3 h-3 text-cyan-400" />
                                                </button>
                                            )}
                                        </div>
                                        {/* Pagination indicator */}
                                        <div className="text-center font-quicksand font-bold text-[9px] text-gray-400 pt-1.5 leading-none select-none">
                                            {item.index + 1} / {images.length}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="h-40 md:h-24 w-full rounded-xl overflow-hidden relative border border-slate-800/40 group-hover:border-cyan-500/20 transition-all duration-300">
                        <Image
                            src={image || "/sample.jpg"}
                            alt="Project screenshot"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 160px"
                        />
                    </div>
                )}
            </div>

            {/* Column 3: Right side content */}
            <div className="flex-1 flex flex-col justify-between w-full">
                <div className="mb-1">
                    <div className="text-gray-200 font-bold text-lg mb-1.5 leading-snug group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        {title}
                    </div>

                    <p className="font-quicksand text-sm text-gray-300 leading-relaxed">
                        {description}
                    </p>

                    {/* Expandable details / bullet points */}
                    {bullets && bullets.length > 0 && (
                        <div className="mt-3">
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors focus:outline-none"
                            >
                                <span>{isExpanded ? "Hide Details" : "Read Project Details"}</span>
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

            {/* Lightbox / Lightroom Modal */}
            {lightboxImage && (
                <div 
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 transition-all duration-300 ease-out"
                    onClick={() => setLightboxImage(null)}
                >
                    {/* Top Panel Actions */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-50">
                        <div className="font-quicksand font-bold text-sm text-gray-300">
                            Project Image Viewer
                        </div>
                        <div className="flex items-center gap-3">
                            <a 
                                href={lightboxImage} 
                                download
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-1.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold px-4 py-2 rounded-full transition-all"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Download className="w-3.5 h-3.5 text-cyan-400" />
                                Download High-Res
                            </a>
                            <button 
                                onClick={() => setLightboxImage(null)}
                                className="p-2 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full border border-slate-800 transition-colors"
                                title="Close Viewer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Large Image Frame */}
                    <div 
                        className="relative w-full max-w-4xl h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden mt-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={lightboxImage}
                            alt="Project gallery image"
                            fill
                            sizes="1200px"
                            className="object-contain rounded-2xl"
                            priority
                        />
                    </div>

                    {/* Bottom helper */}
                    <div className="mt-4 text-xs font-quicksand text-gray-500 italic">
                        Click outside or press ESC to return
                    </div>
                </div>
            )}
        </div>
    );
}