import React from 'react'
import ProjectHero from './ProjectHero'
import TopRatedProperties from './TopRatedProperties'
import ComingSoon from './ComingSoon'
import AmenitiesCarousel from './AmenitiesCarousel'
import Gallery from './Gallery'
import LocationSection from './LocationSection'

const Project = () => {
  return (
    <div>
        <ProjectHero />
        <TopRatedProperties />
        <ComingSoon />
        <AmenitiesCarousel />
        <Gallery />
        <LocationSection />
    </div>
  )
}

export default Project