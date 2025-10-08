import React from 'react'
import BlogBanner from './BlogBanner'
import BlogContent from './BlogContent'
import PropertyKnowledge from './PropertyKnowledge';
import { Helmet } from "react-helmet";

const Blogs = () => {
  return (
    <div>
      <Helmet>
              <title>Rockfort Real Estate Blog | Property Tips & Updates in Trichy</title>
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
      <PropertyKnowledge />
        
    </div>
  )
}

export default Blogs