import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='pt-10 text-2xl font-semibold text-center text-gray-600'>
        <p>CONTACT <span className='font-bold text-gray-800'>US</span> </p>
      </div>
      <div className='flex flex-col justify-center gap-10 my-10 text-sm md:flex-row mb-28'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col items-start justify-center gap-6'>
          <p className='text-lg font-semibold text-gray-800'>OUR OFFICE</p>
          <p>Road No-2, Polt-2 <br /> Boropool,Halishashar,Chottogram.</p>
         
          <p className='text-gray-700'>Tel:C-233095 <br /> C-233097 <br /> Email : book_my_doctor@gmail.com</p>
          <p className='text-lg font-semibold text-gray-700'> Carrers at Book_My_Doctor</p>
          <p className='text-gray-700 '>Learn more about our teams and job openings.</p>
          <button className='px-8 py-4 text-sm transition-all duration-500 border border-black hover:bg-black hover:text-white'>Explore Jobs</button>
        </div>
      </div>
      
    </div>
  )
}

export default Contact
