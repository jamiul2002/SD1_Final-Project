import React from 'react'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        {/*-----left section-----*/}
        <div>
            <p className='w-full leading-6 text-gray-600 md:w-2/3'>"Book My Doctor is your trusted partner in healthcare. We connect patients with experienced and verified doctors, making it easy to schedule appointments and get the care you need. With a commitment to reliability, accessibility, and quality, we aim to simplify your healthcare journey — one click at a time."

</p>
        </div>
         {/*-----center section-----*/}
        <div>
            <p className='mb-5 text-xl font-medium'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
         {/*-----right section-----*/}
        <div>
            <p className='mb-5 text-xl font-medium'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>01309733827</li>
                <li>01319012179</li>
                <li>jamiul2002@gmail.com</li>
                <li>nihal26746@gmail.com</li>
            </ul>
        </div>

      </div>
    </div>
  )
}

export default Footer
