import React from 'react'
import DrivenWeAre from './DrivenWeAre'
import BenefitsSection from './BenefitsSection'
import BetterWay from './BetterWay'
import Testimonials from './Testimonials'
import PropertyMove from './PropertyMove';
import { Helmet } from "react-helmet";

const Aboutus = () => {
  return (
    <div>
      <Helmet>
        <title>About Rockfort Real Estate | Trusted Property Experts in Trichy</title>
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
        <DrivenWeAre />
        <BenefitsSection />
        <BetterWay />
        <Testimonials />
        <PropertyMove />
    </div>
  )
}

export default Aboutus