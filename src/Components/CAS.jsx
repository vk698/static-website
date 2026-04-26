import React from 'react'
import { LuSparkle } from "react-icons/lu";
import { MdOutlineVisibility } from "react-icons/md";
import { FaCubes } from "react-icons/fa6";
export default function CAS() {
  return (
    <div className='mb-10'>
      <h1 className='text-7xl mt-20 text-center font-semibold font-serif'>Credentials & Safety</h1>
      <div className='flex mt-20'>
      <div className='h-80 w-[32%] bg-[#ededed] ml-5 border-l border-dashed flex flex-col justify-between pt-5 pl-5 pb-5 text-gray-500 text-2xl'>
        <LuSparkle size={80} color='black'  />
        <p>Certified Swim Coach <br /> <br /><span className='text-black text-3xl'>CPR & First Aid Certified</span></p>
        
      </div>
      <div className='h-80 w-[32%] bg-[#ededed] ml-5 border-l border-dashed pt-5 pl-5  text-gray-500 text-2xl flex flex-col justify-between'>
        <MdOutlineVisibility size={80} color='black'   />
        <p>Experienced With All Levels <br /> <br /><span className='text-black text-3xl'>Background‑Checked <br />Youth Coach</span></p>
      </div>
      <div className='h-80 w-[32%] bg-[#ededed] ml-5 border-l border-dashed pt-5 pl-5  text-gray-500 text-2xl flex flex-col justify-between'>
        <FaCubes size={80} color='black'    />
        <p>Insured Professional  <br /> <span className='text-black text-3xl'>Safety‑First Approach</span></p>
      </div>
      </div>
    </div>
  )
}
