export type Testimonial = {
  id: string;
  company: string;
  logo: string;
  text: string;
  highlightedText: string;
  personName: string;
  personRole: string;
  personAvatar: string;
};

export type TestimonialCarouselProps = {
  testimonials: Testimonial[];
  autoPlayInterval?: number;
};
