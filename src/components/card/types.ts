import React from "react";

export type CardProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
  py?: string;
  icon?: React.ReactNode;
  image?: string;
  imageAlt?: string;
};

export type CardHeaderProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  image?: string;
  imageAlt?: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  imageAlt?: string;
};
