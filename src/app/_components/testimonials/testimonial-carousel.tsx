"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { TestimonialCarouselProps } from "./types";

export const TestimonialCarousel = ({
  testimonials,
  autoPlayInterval = 5000,
}: TestimonialCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1,
      );
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [currentIndex, testimonials.length, autoPlayInterval]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="w-full px-4 xl:px-20 py-20 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Company Logo */}
        <div className="flex justify-center mb-12">
          <Image
            src={currentTestimonial.logo}
            alt={`${currentTestimonial.company} logo`}
            width={180}
            height={60}
            className="object-contain"
          />
        </div>

        {/* Testimonial Content */}
        <div className="text-center mb-12">
          <p className="text-base md:text-lg text-secondary-300 leading-14 mb-2">
            {currentTestimonial.text}{" "}
            <span className="text-2xl font-bold">
              {currentTestimonial.highlightedText}
            </span>{" "}
            &nbsp; while reducing cost and stay ahead of the competition by
            proactively addressing customer needs based on data-driven insights
          </p>
        </div>

        {/* Person Info */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative w-16 h-16">
            <Image
              src={currentTestimonial.personAvatar}
              alt={currentTestimonial.personName}
              width={64}
              height={64}
              className="rounded-full object-cover"
            />
          </div>
          <div className="text-left">
            <p className="text-[22px] font-semibold text-secondary-300">
              {currentTestimonial.personName}
            </p>
            <p className="text-lg text-secondary-300">
              {currentTestimonial.personRole}
            </p>
          </div>
        </div>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-3 h-3 bg-primary-100"
                  : "w-2 h-2 bg-secondary-400/30 hover:bg-secondary-400/50"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
