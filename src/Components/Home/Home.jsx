import React from 'react'
import Hero from './Hero'
import AboutRE from './AboutRE'
import OurService from './OurService'
import StartYourJourney from './StartYourJourney'
import AdvisorsSection from './AdvisorsSection'
import TestimonialSection from './TestimonialSection'
import ContactSection from './ContactSection'

const Home = () => {
  return (
    <div>
        <Hero />
        <AboutRE />
        <OurService />
        <StartYourJourney />
        <AdvisorsSection/>
        <TestimonialSection />
        <ContactSection />
    </div>
  )
}

export default Home