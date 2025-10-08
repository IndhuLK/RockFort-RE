import React from "react";
import ProjectHero from "./ProjectHero";
import TopRatedProperties from "./TopRatedProperties";
import ComingSoon from "./ComingSoon";
import AmenitiesCarousel from "./AmenitiesCarousel";
import Gallery from "./Gallery";
import LocationSection from "./LocationSection";
import { Helmet } from "react-helmet";

const Project = () => {
  return (
    <div>
      <Helmet>
        <title>Rockfort Properties in Trichy | Buy Premium Plots</title>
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
      <ProjectHero />
      <TopRatedProperties />
      
      <AmenitiesCarousel />
      
      <LocationSection />
    </div>
  );
};

export default Project;
