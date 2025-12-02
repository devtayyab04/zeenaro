import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Feature from './components/Feature'
import CategoryShowcase from './components/CategoryShowcase'
import Arrival from './components/Arrival'
import Classic from './components/Classic'
import BestSelling from './components/BestSelling'
import Image from './components/image'
import Slider from './components/Slider'
import AlsoLike from './components/AlsoLike'
import Blog from './components/Blog'
import NewsLetter from './components/NewsLetter'
import Footer from './components/Footer'

const page = () => {
  return (
    <div>
      <Hero />
      <Feature />
      <CategoryShowcase />
      <Arrival />
      <Classic />
      <BestSelling />
      <Image />
      <Slider />
      <AlsoLike />
      <Blog />
      <NewsLetter />
    </div>
  )
}

export default page
