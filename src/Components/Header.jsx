import React from 'react'
import { CgProfile } from "react-icons/cg";

const Header = () => {
  return (
    <div className='h-20 flex justify-between bg-[#d2381f] items-center px-10 text-white text-[25px] fixed w-screen' >
      <p>Aquaflow Dynamics</p>
      <div className='flex w-200 justify-between items-center'>
        <a className=' underline' href="">Home</a>
        <a className=' hover:underline' href="">About</a>
        <a className=' hover:underline' href="">Method</a>
        <a className=' hover:underline' href="">Programs</a>
        <a className=' hover:underline' href="">Testimonials</a>
       <div className='flex items-center w-25 justify-between hover:text-gray-200'><CgProfile color='white' size={25} />Log in</div>
      </div>
      <button className='bg-white text-black p-3 py-0.8 text-[20px] w-50 hover:underline'>BOOK NOW</button>
    </div> 
  )
}

export default Header
