import React from "react";
import { Hero, Services, Portfolio, Testimonials, ContactCTA } from "@/components/home";
import SEO from "@/components/common/SEO";

const Landing: React.FC = () => (
  <>
    <SEO
      title="NexoraLab Technologies — Ship Fast, Scale Cleanly"
      description="Custom software engineering, web redesigns, mobile apps, and AI product studio."
    />
    <Hero />
    <Services />
    <Portfolio />
    <Testimonials />
    <ContactCTA />
  </>
);

export default Landing;
