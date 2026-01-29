"use client";

import Image from "next/image";

export const Hero = () => {
  const features = [
    "Conventional AI",
    "Hyper-connectivity",
    "Advanced Analytics",
  ];

  return (
    <section className="bg-primary-100 w-full px-4 xl:px-20 pt-20 pb-[100px]">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-background text-lg tracking-widest mb-6">
          REQUEST DEMO
        </p>

        <h1 className="text-background text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-8 leading-tight">
          We&apos;d love to hear from you
        </h1>

        <p className="text-background/90 text-sm md:text-base lg:text-lg mb-12 max-w-4xl mx-auto">
          Contact us, and we will promptly respond with real-time solutions
          utilizing:
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 lg:gap-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-3 text-background"
            >
              <Image
                src="/images/check-icon.png"
                alt="check icon"
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <span className="text-sm md:text-base lg:text-lg font-medium">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
