import React from 'react'
import Hero from './Hero'
import AboutRE from './AboutRE'
import OurService from './OurService'
import StartYourJourney from './StartYourJourney'
import AdvisorsSection from './AdvisorsSection'

const Home = () => {
  return (
    <div>
        <Hero />
        <AboutRE />
        <OurService />
        <StartYourJourney />
        <AdvisorsSection/>
    </div>
  )
}

export default Home