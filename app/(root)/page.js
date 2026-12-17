import React from "react";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import ProcessSection from "@/components/home/ProcessSection";
import ClosingCTA from "@/components/home/ClosingCTA";
import Faq from "@/components/home/Faq";
import TestimonialsSection from "@/components/home/Testimonials";
import ClientsSection from "@/components/home/OurClients";
import UpdatedAbout from "@/components/home/UpdatedAbout"
import WhyUsSection from "@/components/home/WhyUsSection";
function Page() {
  return (
    <>
      <Hero />
      <UpdatedAbout />
      <WhyUsSection />
      <Services />
      <ProcessSection />
      <ClientsSection/>
      <TestimonialsSection/>
      <Faq />
      <ClosingCTA />

    </>
  );
}

export default Page;
