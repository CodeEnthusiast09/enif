import { Featured } from "./_components/featured";
import { Footer } from "./_components/footer";
import { Form } from "./_components/form";
import { Hero } from "./_components/hero-section";
import { Integrations } from "./_components/intergrations";
import { Navbar } from "./_components/navbar";
import { testimonials } from "./_components/testimonials/testeminials";
import { TestimonialCarousel } from "./_components/testimonials/testimonial-carousel";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />

      <Hero />

      <Form />

      <Featured />

      <Integrations />

      <TestimonialCarousel testimonials={testimonials} />

      <Footer />
    </main>
  );
}
