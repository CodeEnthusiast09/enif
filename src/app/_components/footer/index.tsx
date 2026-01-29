"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/button";
import { FaTwitter, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  const solutions = [
    { label: "Conversational AI", href: "#conversational-ai" },
    { label: "Automation", href: "#automation" },
    { label: "Sales Pilot", href: "#sales-pilot" },
    { label: "Trust Guide", href: "#trust-guide" },
  ];

  const industries = [
    { label: "Financial Technology", href: "#financial-technology" },
    { label: "E-Commerce", href: "#e-commerce" },
    { label: "Travel and Hospitality", href: "#travel-hospitality" },
    { label: "Education", href: "#education" },
  ];

  return (
    <footer className="bg-primary-100 w-full pt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Top Section - Logo, Links, and Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo Column */}
          <div className="flex flex-col">
            <Image
              alt="Enif logo"
              src="/images/logo.png"
              width={145}
              height={82}
              className="w-24 h-8"
            />
          </div>

          {/* Solutions Column */}
          <div>
            <h3 className="text-background text-lg font-semibold mb-6">
              Solutions
            </h3>
            <ul className="space-y-4">
              {solutions.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-background/90 hover:text-background text-base transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Column */}
          <div>
            <h3 className="text-background text-lg font-semibold mb-6">
              Industries
            </h3>
            <ul className="space-y-4">
              {industries.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-background/90 hover:text-background text-base transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Buttons Column */}
          <div className="flex flex-col items-start lg:items-end gap-4">
            <Button
              variant="primary"
              className="w-full sm:w-40 text-base font-medium rounded-full"
            >
              Get Started
            </Button>

            <Button
              variant="transparent"
              className="w-full sm:w-40 text-base font-medium rounded-full border-2 border-background text-background hover:bg-background/10"
            >
              Request Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Section - Copyright and Social Icons */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 px-4 md:px-6 lg:px-8 xl:px-20 border-t border-background/20">
        {/* Copyright */}
        <p className="text-background/80 text-sm">© 2023 Enif</p>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <Link
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-background flex items-center justify-center hover:bg-background/90 transition-colors"
            aria-label="Twitter"
          >
            <FaTwitter className="text-primary-100 text-xl" />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-background flex items-center justify-center hover:bg-background/90 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="text-primary-100 text-xl" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
