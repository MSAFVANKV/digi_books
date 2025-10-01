"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import Image from "next/image";

const slides = [
  { id: 1, src: "/images/banner04.png", alt: "Banner 1" },
  { id: 2, src: "/images/banner05.png", alt: "Banner 2" },
];

const HomeSlider = () => {
  const swiperRef = useRef<SwiperType>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop
        speed={2000}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex); // track active slide
        }}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-[500px] md:h-[65vh] sm:h-[60vh]"
              style={{
                backgroundImage: `url('${slide.src}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
                // height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority
                style={{ objectFit: "cover" }}
              /> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation */}
      {/* <button
        onClick={() => swiperRef.current?.slidePrev()}
        className="absolute left-4 top-1/2 z-50 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black transition"
      >
        prev
      </button>
      <button
        onClick={() => swiperRef.current?.slideNext()}
        className="absolute right-4 top-1/2 z-50 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black transition"
      >
        next
      </button> */}

      {/* Custom Dots */}
      {slides.length > 1 && (
        <div
          className="absolute right-1/2 bottom-0 flex gap-2 z-50 
      -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black transition"
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => swiperRef.current?.slideToLoop(index)}
              className={` rounded-full duration-300 transition ${
                activeIndex === index
                  ? "bg-white scale-125 w-4 h-1"
                  : "bg-white/40 hover:bg-white/70 w-3 h-1"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeSlider;
