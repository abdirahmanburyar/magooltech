import React from 'react'
import Layout from '../Layouts/Layout'
import Slideshow from '../Components/Home/Slideshow'
import Features from '../Components/Home/Features'
import About from '../Components/Home/About'
import Services from '../Components/Home/Services'
import Portfolio from '../Components/Home/Portfolio'
import Testimonials from '../Components/Home/Testimonials'
import Partners from '../Components/Home/Partners'
import Blog from '../Components/Home/Blog'
import Contact from '../Components/Home/Contact'

export default function Welcome({ services, posts, portfolios, slides, partners, testimonials }) {
    return (
        <Layout>
            <Slideshow slides={slides} />
            <Features />
            <About />
            <Services services={services} />
            <Portfolio portfolios={portfolios} />
            <Testimonials testimonials={testimonials} />
            <Partners partners={partners} />
            <Blog posts={posts} />
            <Contact />
        </Layout>
    )
}
