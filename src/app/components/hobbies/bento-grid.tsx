"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  BookOpen, 
  Trophy, 
  Trees, 
  Bike, 
  Sparkles, 
  Download, 
  X 
} from "lucide-react";

interface StackImage {
  id: number;
  src: string;
  caption: string;
}

// 1. MOVED OUTSIDE: Gallery Tile Sub-component
const GalleryTile = ({ 
  src, 
  alt, 
  caption, 
  openLightbox,
  spanClass = "md:col-span-1 md:row-span-1" 
}: { 
  src: string; 
  alt: string; 
  caption: string; 
  openLightbox: (src: string, caption: string) => void; // Added as prop
  spanClass?: string;
}) => {
  return (
    <div 
      className={`relative h-[220px] md:h-auto rounded-3xl overflow-hidden cursor-pointer group border border-slate-800/80 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] ${spanClass}`}
      onClick={() => openLightbox(src, caption)}
    >
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.5)]">
        {/* Fixed bg-slate-350 */}
        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500 border border-slate-400/40 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.8),inset_-1.5px_-1.5px_2px_rgba(0,0,0,0.5)]" />
      </div>

      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 300px"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <span className="text-xs bg-black/60 border border-slate-800 text-gray-200 px-3 py-1.5 rounded-full backdrop-blur-sm">Zoom In</span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10">
        <p className="text-xs font-bold text-gray-100 font-quicksand tracking-wide drop-shadow-md">{caption}</p>
      </div>
    </div>
  );
};

export default function BentoGrid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxCaption, setLightboxCaption] = useState<string | null>(null);

  const stackImages: StackImage[] = [
    { id: 1, src: "/sample1.jpg", caption: "Lassen Peak, Lassen NP" },
    { id: 14, src: "/Santa Barbara Dusk.jpeg", caption: "Santa Barbara Dusk" },
    { id: 18, src: "/sample18.jpg", caption: "Pebble Beach Coastline" },
    { id: 2, src: "/sample2.jpg", caption: "Lake Manzanita, Lassen NP" },
    { id: 17, src: "/sample17.jpg", caption: "Pebble Beach Rocks" },
    { id: 3, src: "/sample3.jpg", caption: "Bumpass Hell, Lassen NP" },
    { id: 4, src: "/sample4.jpg", caption: "Kings Creek, Lassen NP" },
    { id: 5, src: "/sample5.jpg", caption: "Emerald Lake, Lassen NP" },
    { id: 6, src: "/sample6.jpg", caption: "Lassen NP Trail Views" },
    { id: 7, src: "/sample7.jpg", caption: "Newport Beach Harbor" },
    { id: 13, src: "/sample13.jpeg", caption: "San Clemente Beach" },
    { id: 15, src: "/sample15.jpeg", caption: "Sunset at Pismo Beach" }
  ];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % stackImages.length);
      setIsAnimating(false);
    }, 350);
  };

  const openLightbox = (src: string, caption: string) => {
    setLightboxImage(src);
    setLightboxCaption(caption);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    setLightboxCaption(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getStackSlice = () => {
    const slice = [];
    for (let i = 2; i >= 0; i--) {
      const idx = (currentIndex + i) % stackImages.length;
      slice.push({
        ...stackImages[idx],
        level: i
      });
    }
    return slice;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 select-none">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 md:auto-rows-[220px] md:grid-rows-[140px_140px] lg:grid-rows-[140px]">
        
        {/* Welcome Card */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-5 transition-all duration-300 hover:border-cyan-500/20 hover:shadow-[0_0_30px_rgba(6,182,212,0.08)] flex flex-col justify-between md:col-span-2 md:row-span-1 group">
          <div>
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-bold font-quicksand transition-colors mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Portfolio
            </Link>
            <h2 className="text-2xl md:text-3xl font-bold font-league_spartan text-gray-200 group-hover:text-cyan-300 transition-colors">
              Adventures & Scrapbook
            </h2>
          </div>
          <div className="text-[10px] text-gray-500 font-quicksand">
            Click images to expand
          </div>
        </div>

        {/* Reading / Kindle Card */}
        <div className="bg-gradient-to-r from-amber-950/20 via-slate-900/60 to-slate-900/40 border border-slate-800/80 rounded-3xl p-5 transition-all duration-300 hover:border-amber-500/20 hover:shadow-[0_0_30px_rgba(245,158,11,0.08)] grid grid-cols-1 md:grid-cols-2 gap-6 items-center md:col-span-2 md:row-span-1 group">
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <div className="p-2 bg-amber-950/80 rounded-xl text-amber-400 border border-amber-800/50">
                  <BookOpen className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-lg font-bold font-league_spartan text-gray-200 group-hover:text-amber-300 transition-colors">
                  Kindle Library
                </h3>
              </div>
              <p className="text-xs font-quicksand text-gray-400 leading-relaxed">
                My nightly ritual to unplug and relax.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-1.5 mt-4">
              <span className="bg-amber-950/40 border border-amber-800/30 px-2 py-0.5 rounded-full text-[9px] font-bold text-amber-400/90 font-quicksand">Science Fiction</span>
              <span className="bg-amber-950/40 border border-amber-800/30 px-2 py-0.5 rounded-full text-[9px] font-bold text-amber-400/90 font-quicksand">Biographies</span>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-1.5 bg-slate-950/50 border border-slate-900 rounded-2xl py-2.5 px-3.5">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-2">
              <div>
                <p className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">Current Read</p>
                <p className="text-xs font-bold font-quicksand text-amber-100">Mistborn <span className="text-gray-400 font-normal">by Brandon Sanderson</span></p>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-0.5">
              <div>
                <p className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">Up Next</p>
                <p className="text-xs font-bold font-quicksand text-gray-300">Red God <span className="text-gray-500 font-normal">by Pierce Brown</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Racket Sports Card */}
        <div className="bg-gradient-to-br from-cyan-950/40 via-slate-900/60 to-slate-900/40 border border-slate-800/80 rounded-3xl p-6 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col md:flex-row gap-6 overflow-hidden md:col-span-2 md:row-span-2 group">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-cyan-950/80 rounded-2xl text-cyan-400 border border-cyan-800/50">
                  <Trophy className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-league_spartan text-gray-200 group-hover:text-cyan-300 transition-colors">
                  Racket Sports
                </h3>
              </div>
              <p className="text-xs md:text-sm font-quicksand text-gray-300 leading-relaxed">
                I've been playing tennis since childhood and am an avid fan of the sport. I competed on the Varsity team throughout high school as the top singles player.
              </p>
              <p className="text-xs md:text-sm font-quicksand text-gray-300 leading-relaxed mt-3">
                Beyond singles tennis, I love fast-paced doubles, badminton, table tennis, and recently picked up pickleball. This quarter at UCLA, I'm playing intramural badminton!
              </p>
            </div>
          </div>
          <div 
            className="w-full md:w-[200px] h-[200px] md:h-full relative rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 border border-slate-800 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-shadow"
            onClick={() => openLightbox("/Tennis2.JPG", "Tennis Court View")}
          >
            <Image
              src="/Tennis2.JPG"
              alt="Tennis Racket and Court"
              fill
              sizes="300px"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <span className="text-xs bg-black/60 border border-slate-800 text-gray-200 px-3 py-1.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Zoom In
              </span>
            </div>
          </div>
        </div>

        {/* Photo Stack Card */}
        <div className="bg-gradient-to-br from-purple-950/20 via-slate-900/60 to-slate-900/40 border border-slate-800/80 rounded-3xl p-6 transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] flex flex-col justify-between md:col-span-2 md:row-span-2 group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold font-league_spartan text-gray-200 group-hover:text-purple-300 transition-colors">
              Postcard Gallery
            </h3>
            <span className="text-[10px] text-gray-500 font-quicksand bg-slate-950/50 px-2.5 py-1 rounded-full border border-slate-800/50">
              Click photo to flip
            </span>
          </div>

          <div className="relative flex-1 w-full flex items-center justify-center min-h-[300px] md:min-h-0">
            {getStackSlice().map((item) => {
              let transformClass = "";
              let zIndexClass = "";
              let opacityClass = "opacity-100";

              if (item.level === 0) {
                zIndexClass = "z-30";
                // Fixed scale-102
                transformClass = isAnimating 
                  ? "translate-x-[110%] rotate-12 opacity-0 scale-95 pointer-events-none" 
                  : "translate-x-0 rotate-1 group-hover:rotate-0 hover:scale-[1.02] cursor-pointer";
              } else if (item.level === 1) {
                zIndexClass = "z-20";
                // Fixed scale-98
                transformClass = "translate-y-2 translate-x-1.5 -rotate-2 scale-[0.98]";
              } else {
                zIndexClass = "z-10";
                transformClass = "translate-y-4 -translate-x-1.5 rotate-3 scale-95";
              }

              return (
                <div
                  key={item.id}
                  className={`absolute w-[80%] max-w-[260px] h-[90%] transition-all duration-300 ease-out ${zIndexClass} ${transformClass} ${opacityClass}`}
                  onClick={item.level === 0 ? handleNext : undefined}
                >
                  <div className="w-full h-full bg-slate-900 border border-slate-800/80 p-3 pb-10 rounded-2xl shadow-xl flex flex-col">
                    {/* Fixed border-slate-850 */}
                    <div className="relative flex-1 w-full rounded-lg overflow-hidden bg-black/40 border border-slate-800">
                      <Image
                        src={item.src}
                        alt={item.caption}
                        fill
                        sizes="300px"
                        className="object-cover"
                        priority={item.level === 0}
                      />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          openLightbox(item.src, item.caption);
                        }}
                        className="absolute top-2 right-2 p-1.5 bg-black/75 hover:bg-black/90 text-white rounded-full border border-slate-800 transition-colors z-40 shadow-lg"
                        title="Zoom Image"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      </button>
                    </div>
                    <div className="text-center font-quicksand font-bold text-[11px] md:text-xs text-gray-300 pt-2.5 italic truncate">
                      {item.caption}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hiking & Outdoors Card */}
        <div className="bg-gradient-to-b from-green-950/20 via-slate-900/60 to-slate-900/40 border border-slate-800/80 rounded-3xl p-6 transition-all duration-300 hover:border-green-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] flex flex-col justify-between overflow-hidden md:col-span-1 md:row-span-2 group">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-green-950/80 rounded-2xl text-green-400 border border-green-800/50">
                <Trees className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-league_spartan text-gray-200 group-hover:text-green-300 transition-colors">
                Hiking & Biking
              </h3>
            </div>
            <p className="text-xs font-quicksand text-gray-300 leading-relaxed mb-4">
              Growing up in South Orange County, I've explored almost every local hiking and road cycling trail. 
            </p>
            
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              National Parks Visited
            </h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs font-quicksand text-gray-300 mb-4">
              {['Yosemite', 'Sequoia', 'Zion', 'Yellowstone', 'Glacier', 'Death Valley', 'Saguaro', 'Arches', 'Lassen', 'Joshua Tree'].map((park) => (
                <li key={park} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                  <span className="truncate">{park}</span>
                </li>
              ))}
            </ul>
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              Wishlist not planned
            </h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs font-quicksand text-gray-300">
              {['Big Sur', 'Denali', 'Grand Canyon'].map((wish) => (
                <li key={wish} className="flex items-center gap-1.5 text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-700 flex-shrink-0" />
                  <span className="truncate">{wish}</span>
                </li>
              ))}
            </ul>
          </div> 
        </div>

        {/* Gallery Tiles */}
        <GalleryTile 
          src="/sample8.jpg" 
          alt="Sierra Vistas" 
          caption="Echo Park, Los Angeles"
          openLightbox={openLightbox}
        />

        <GalleryTile 
          src="/sample14.jpeg" 
          alt="Royce Hall UCLA" 
          caption="Powell Library, UCLA Campus"
          openLightbox={openLightbox}
        />

        <GalleryTile 
          src="/sample10.jpg" 
          alt="Zion Mountain Cliffs" 
          caption="Niagara Falls, Ontario"
          openLightbox={openLightbox}
        />

        <GalleryTile 
          src="/sample19.jpg" 
          alt="Pebble Beach" 
          caption="Pebble Beach"
          openLightbox={openLightbox}
        />

        <GalleryTile 
          src="/sample9.jpg" 
          alt="Laguna Beach, Orange County" 
          caption="Laguna Beach, Orange County"
          openLightbox={openLightbox}
        />

        <GalleryTile 
          src="/sample12.jpeg" 
          alt="Dana Point Coastal Hike" 
          caption="Pacific Coast Highway"
          openLightbox={openLightbox}
        />

      </div>

      {/* Lightbox / Lightroom Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 transition-all duration-300 ease-out"
          onClick={closeLightbox}
        >
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-50">
            <div className="font-quicksand font-bold text-sm text-gray-300">
              {lightboxCaption}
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
                onClick={closeLightbox}
                className="p-2 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full border border-slate-800 transition-colors"
                title="Close Viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div 
            className="relative w-full max-w-4xl h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden mt-8"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImage}
              alt={lightboxCaption || "Adventures gallery image"}
              fill
              sizes="1200px"
              className="object-contain rounded-2xl"
              priority
            />
          </div>

          <div className="mt-4 text-xs font-quicksand text-gray-500 italic">
            Click outside or press ESC to return
          </div>
        </div>
      )}
    </div>
  );
}