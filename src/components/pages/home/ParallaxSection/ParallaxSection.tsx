"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxSectionProps {
  background: string;
  title: string;
  subtitle?: string;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  background,
  title,
  subtitle,
}) => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        y: "20%", // parallax scroll distance
        ease: "none",
        scrollTrigger: {
          trigger: bgRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 -z-10">
        <Image
          src={background}
          alt="Parallax Background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/40 -z-0" /> */}

      {/* Text Content */}
      <div className="flex h-full flex-col items-center justify-center text-center text-white px-4">
        <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
        {subtitle && (
          <p className="mt-3 text-lg md:text-xl max-w-2xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
};

export default ParallaxSection;
