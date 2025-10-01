//   useEffect(() => {
//     if (imgRef.current) {
//       gsap.fromTo(
//         imgRef.current,
//         { x: 200, scale: 0.8, opacity: 0 },
//         {
//           x: 0,
//           scale: 1,
//           opacity: 1,
//           ease: "power2.out",
//           scrollTrigger: {
//             trigger: imgRef.current,
//             start: "top 80%", // when top of image hits 80% of viewport
//             end: "top 30%",
//             scrub: true,
//           },
//         }
//       );
//     }
//   }, []);
"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxSectionProps {
  background?: string;
  title: string;
  subtitle?: string;
}

const ParallaxSection2: React.FC<ParallaxSectionProps> = ({
  background,
  title,
  subtitle,
}) => {
  // Use a ref for the image container that we want to move.
  const imgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imgContainerRef.current) {
      gsap.to(imgContainerRef.current, {
        backgroundPosition: "center 80%", // or adjust Y for parallax
        ease: "none",
        scrollTrigger: {
          trigger: imgContainerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section className="flex h-[60vh] w-full relative overflow-hidden">
      {/* Left Text/Content */}
      {/* This is the yellow section in the video. bg-[#f9c303] The content in this div will scroll normally. */}
      <div className="w-1/2 z-20 bg-[#bfbed6] flex flex-col justify-center items-start px-12 py-8 text-black space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
        {subtitle && <p className="text-lg md:text-xl max-w-md">{subtitle}</p>}

        <button className="mt-4 px-6 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors">
          More about our solutions
        </button>
      </div>

      {/* Right Image - This section is the focus of the parallax effect */}
      <div className="w-1/2 relative h-full overflow-hidden">
        {/* The image wrapper (imgContainerRef) will be the element we animate.
            It's set to be 120% tall to provide extra space for the movement (10% up and 10% down). */}
        <div
          ref={imgContainerRef}
          style={{
            backgroundImage: `url(${background || "/images/parallax02.jpg"})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        ></div>
      </div>
    </section>
  );
};

export default ParallaxSection2;
