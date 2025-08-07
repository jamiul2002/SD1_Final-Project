import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='pt-10 text-2xl text-center text-gray-700'>
        <p>ABOUT <span className='font-medium text-gray-900'>US</span></p>
      </div>

      <div className='flex flex-col gap-12 my-10 md:flex-row'>
           <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
           <div className='flex flex-col justify-center gap-6 text-sm text-gray-600 md:w-2/4'>
            <p>Book My Doctor is a Bangladesh-based online platform designed to make finding and booking a doctor easier, faster, and more reliable. Whether you're in Dhaka or anywhere else in the country, we help connect you with experienced and registered doctors across a wide range of specializations.</p>
            <p>We understand the challenges of traditional appointment booking—long waits, crowded clinics, and misinformation. Thats why Book My Doctor offers a simple and seamless way to view doctor profiles and book appointments online from the comfort of your home. From general physicians and pediatricians to gynecologists, dermatologists, neurologists, and more  we bring trusted healthcare professionals to your fingertips</p>
            <p>We believe that quality healthcare should be accessible to everyone. Our mission is to provide a dependable and user-friendly digital healthcare experience for people all over Bangladesh.</p>
            <p className='font-semibold text-gray-900'>Book My Doctor - Your trusted digital gateway to healthcare.</p>
           </div>
      </div>      
    </div>
  )
}

export default About
