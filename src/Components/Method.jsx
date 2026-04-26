import React from 'react'
import { SlLayers } from "react-icons/sl";
export default function Method() {
  return (
     <div className='flex flex-col bg-[#ededed] justify-between items-center h-screen '>
        <SlLayers size={60} className='mt-40' />
        <div className='flex flex-col items-center'><p className='text-7xl font-medium'>A Philosophy of </p> <p className='text-7xl font-medium'> Fluid Power</p></div>
       <div className='flex flex-col items-center text-[#515151]  text-3xl'>
        <p>We focus on the synergy between technique, strength, and mindset. My approach</p>
        <p>deconstructs every movement to build efficient, powerful strokes, ensuring you move</p>
        <p>through the water with more speed and less effort. </p>
       </div>
       <div className='flex flex-col items-center text-[#515151] text-3xl'>
        <p>Fluid power is the synthesis of biomechanical precision and mental focus. By refining the</p>
        <p>dynamics of your flow, we unlock hidden velocity and sustainable high-performance</p>
        <p>endurance for every athlete.</p>
       </div>
        <div className='bg-[#ededed]  h-10 w-full sticky bottom-0'></div>    
    </div>
  )
}
