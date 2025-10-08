import React from "react";
import Hero from "./Hero";
import AboutRE from "./AboutRE";
import OurService from "./OurService";
import StartYourJourney from "./StartYourJourney";
import AdvisorsSection from "./AdvisorsSection";
import TestimonialSection from "./TestimonialSection";
import ContactSection from "./ContactSection";
import { Helmet } from "react-helmet";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Rockfort Real Estate | Premium Plots in Trichy</title>
        <meta
          name="description"
          content="Explore our recent projects and case studies."
        />
        <meta name="keywords" content="projects, portfolio, work" />
        <meta property="og:title" content="Projects | My Website" />
        <meta
          property="og:description"
          content="Explore our recent projects and case studies."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <Hero />
      <AboutRE />
      <OurService />
      <StartYourJourney />
      <AdvisorsSection />
      <TestimonialSection />
      <ContactSection />
    </div>
  );
};

export default Home;
