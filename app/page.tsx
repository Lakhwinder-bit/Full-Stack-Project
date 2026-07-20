import React from 'react'
import Header from "@/components/layout/header/header"
import Hero from "@/components/home/heroSlider/hero"
import Catagory from "@/components/home/Shop by Category/category"
import FeaturedProducts from '@/components/home/FeaturedProducts/FeaturedProducts'
import SaleBanner from '@/components/home/SaleBanner/saleBanner'
import WhyChooseUs from '@/components/home/whyWeChoose/whyWechoose'
import Testimonials from '@/components/home/Testimonials/Testimonials'
import InstagramGallery from '@/components/home/InstagramGallery'
import Footer from '@/components/home/footer/Footer'

export default function Home(){
  return(
  <>
   
    <Hero />
    <Catagory />
    <FeaturedProducts />
    <SaleBanner />
    <WhyChooseUs />
    <Testimonials />
    <InstagramGallery />
   
</>
  )
}