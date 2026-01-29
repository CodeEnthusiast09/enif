"use client";

import Image from "next/image";

type IntegrationLogo = {
  src: string;
  alt: string;
  position: { top: string; left: string };
  size: number;
  priority: "high" | "medium";
};

const integrationLogos: IntegrationLogo[] = [
  // Top row - left to right
  {
    src: "/images/zoom-logo.png",
    alt: "Zoom",
    position: { top: "40%", left: "8%" },
    size: 120,
    priority: "high",
  },
  {
    src: "/images/z-logo.png",
    alt: "Zendesk",
    position: { top: "38%", left: "25%" },
    size: 120,
    priority: "medium",
  },
  {
    src: "/images/evernote.png",
    alt: "Evernote",
    position: { top: "18%", left: "38%" },
    size: 64,
    priority: "high",
  },
  {
    src: "/images/google.png",
    alt: "Google",
    position: { top: "18%", left: "52%" },
    size: 120,
    priority: "medium",
  },
  {
    src: "/images/dropbox.png",
    alt: "Dropbox",
    position: { top: "18%", left: "78%" },
    size: 120,
    priority: "high",
  },

  // Middle row - left to right
  {
    src: "/images/mailchimp.png",
    alt: "Mailchimp",
    position: { top: "65%", left: "17%" },
    size: 64,
    priority: "medium",
  },
  {
    src: "/images/slack.png",
    alt: "Slack",
    position: { top: "47%", left: "44%" },
    size: 64,
    priority: "high",
  },
  {
    src: "/images/trello.png",
    alt: "Trello",
    position: { top: "35%", left: "65%" },
    size: 64,
    priority: "medium",
  },
  {
    src: "/images/salesforce.png",
    alt: "Salesforce",
    position: { top: "60%", left: "80%" },
    size: 93,
    priority: "high",
  },
  {
    src: "/images/shopify.png",
    alt: "Shopify",
    position: { top: "47%", left: "91%" },
    size: 120,
    priority: "medium",
  },
];

// Decorative dots scattered around
const decorativeDots = [
  { top: "10%", left: "5%", size: 4 },
  { top: "25%", left: "18%", size: 6 },
  { top: "20%", left: "45%", size: 5 },
  { top: "15%", left: "68%", size: 4 },
  { top: "12%", left: "92%", size: 6 },
  { top: "35%", left: "12%", size: 5 },
  { top: "48%", left: "28%", size: 4 },
  { top: "40%", left: "58%", size: 6 },
  { top: "32%", left: "85%", size: 5 },
  { top: "50%", left: "95%", size: 4 },
];

export const Integrations = () => {
  return (
    <section className="w-full bg-secondary-00 relative">
      {/* Top Wave - Transition from previous section to gray background */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-[80px] md:h-[120px] block"
      >
        <path
          d="M0 60L50 63C100 66 200 72 300 72C400 72 500 66 600 63C700 60 800 60 900 63C1000 66 1100 72 1150 75L1200 78L1200 120L1150 120C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120L0 120Z"
          fill="#f3f3f3"
        />
      </svg>

      <div className="bg-[#f3f3f3]">
        {/* Floating Logos Container */}
        <div className="relative h-[400px]">
          {/* Integration Logos */}
          {integrationLogos.map((logo, index) => (
            <div
              key={index}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-110 ${
                logo.priority === "medium" ? "hidden md:block" : ""
              }`}
              style={{
                top: logo.position.top,
                left: logo.position.left,
              }}
            >
              <div className="p-4">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.size}
                  height={logo.size}
                  className="object-contain"
                />
              </div>
            </div>
          ))}

          {/* Decorative Dots */}
          {decorativeDots.map((dot, index) => (
            <div
              key={`dot-${index}`}
              className="absolute rounded-full bg-secondary-300/30"
              style={{
                top: dot.top,
                left: dot.left,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="text-center max-w-[60rem] mx-auto px-4 pb-16 md:pb-24">
          <h2 className="text-4xl md:text-6xl  font-extrabold text-secondary-300 mb-6">
            Integrate Top Work Tools
          </h2>
          <p className="text-lg text-secondary-300 pt-4">
            Create smooth workflow across multiple channels to boost
            productivity and drive collaboration among teams. Enjoy real-time
            insights on workflow performance and identify bottlenecks.
          </p>
        </div>
      </div>

      {/* Bottom Wave - Transition from gray background to next section */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-[80px] md:h-[120px] block"
      >
        <path
          d="M0 42L50 39C100 36 200 30 300 30C400 30 500 36 600 39C700 42 800 42 900 39C1000 36 1100 30 1150 27L1200 24L1200 0L1150 0C1100 0 1000 0 900 0C800 0 700 0 600 0C500 0 400 0 300 0C200 0 100 0 50 0L0 0Z"
          fill="#f3f3f3"
        />
      </svg>
    </section>
  );
};
