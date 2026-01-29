"use client";

import { Card } from "@/components/card";
import { FeatureItem } from "@/components/card/types";

const features: FeatureItem[] = [
  {
    title: "Escalations",
    description:
      "Automate issue resolution and ensure timely escalations for quick resolution.",
  },
  {
    title: "Deflection",
    description:
      "Reduce support costs and improve customer satisfaction with self-service deflection.",
  },
  {
    title: "Integrations",
    description:
      "Seamlessly integrate Enif with various apps and channels for enhanced automation.",
  },
  {
    title: "Analytics",
    description:
      "Gain valuable insights into customer behavior with advanced analytics.",
  },
  {
    title: "SLA tracking",
    description:
      "Track and meet SLAs with Enif's automated tracking and alerting.",
  },
  {
    title: "Lead generation",
    description:
      "Generate new leads and upsell existing customers with conversational AI.",
  },
  {
    title: "Sentiment analysis",
    description:
      "Analyze customer feedback to improve customer satisfaction and loyalty.",
  },
  {
    title: "Custom workflows",
    description:
      "Design workflows that meet your specific business needs for optimized efficiency.",
  },
  {
    title: "Product development",
    description:
      "Automate product development tasks for faster time-to-market.",
  },
];

export const Featured = () => {
  return (
    <section className="w-full px-4 xl:px-20 py-20 bg-secondary-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-300">
            Experiment at Scale
          </h2>
          <p className="text-lg text-secondary-300">
            Unlock new possibilities across all teams.
          </p>
        </div>

        {/* Grid of Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              title={feature.title}
              description={feature.description}
              image="/images/featured-icon.png"
              imageAlt="Feature icon"
              className="h-full"
              py="py-6"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
