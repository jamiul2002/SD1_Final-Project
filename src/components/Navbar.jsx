import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const [token, setToken] = useState(true)

  // Smooth scroll handler for Home page sections
  const scrollToSection = (id) => {
    if (window.location.pathname === '/') {
      const element = document.getElementById(id)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element) element.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <div className='flex items-center justify-between py-4 mb-5 text-sm border-b border-b-gray-400'>
      <img onClick={()=>navigate('/')} className="cursor-pointer max-w-[300px] h-auto" src={assets.logo2} alt="" />

      <ul className='items-start hidden gap-5 font-medium md:flex'>

        <NavLink to='/'>
          <li className='py-1 cursor-pointer'>HOME</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' />
        </NavLink>

        

        <NavLink to='/doctors'>
          <li className='py-1 cursor-pointer'>ALL DOCTORS</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' />
        </NavLink>

        <NavLink to='/about'>
          <li className='py-1 cursor-pointer'>ABOUT</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' />
        </NavLink>

        <NavLink to='/contact'>
          <li className='py-1 cursor-pointer'>CONTACT</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' />
        </NavLink>

      </ul>

      <div className='flex items-center gap-4'>
        {token ? (
          <div className='relative flex items-center gap-2 cursor-pointer group'>
            <img className='w-8 rounded-full' src={assets.profile_pic} alt='Profile' />
            <img className='w-2.5' src={assets.dropdown_icon} alt='Dropdown' />
            <div className='absolute top-0 right-0 z-20 hidden text-base font-medium text-gray-600 pt-14 group-hover:block'>
              <div className='flex flex-col gap-4 p-4 rounded min-w-48 bg-stone-100'>
                <p onClick={() => navigate('my-profile')} className='cursor-pointer hover:text-black'>
                  My profile
                </p>
                <p onClick={() => navigate('my-appointments')} className='cursor-pointer hover:text-black'>
                  My Appointment
                </p>
                <p onClick={() => setToken(false)} className='cursor-pointer hover:text-black'>
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='hidden px-8 py-3 font-light text-white rounded-full bg-primary md:block'
          >
            Create account
          </button>
        )}
        <img onClick={()=>setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />
      </div>
    </div>
  )
}

export default Navbar
