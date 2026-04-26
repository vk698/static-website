import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
export default function Home() {
  return (
    <div className='flex '>
      <div>
        <img src="https://static.wixstatic.com/media/c837a6_4837338e75f549a0af484e8dbff231cf~mv2.png/v1/fill/w_920,h_891,fp_0.50_0.50,q_90,usm_0.66_1.00_0.01,enc_auto/Templates_Gemini%203%20(Nano%20Banana%20Pro)_2026-03-30_13-32-38.png" alt="Doesn't load" />
      </div>
      <div className='flex flex-col  items-center w-1/2 justify-between p-5'>
<p className='text-[90px] font-bold mt-20 font-stretch-50%'>Propel Your <br />Performance <br />In the Water</p>
<button className='text-white bg-red-600 w-[280px] h-[50px]  flex items-center justify-around px-[20px] hover:underline '>BOOK YOUR SESSION  <IoIosArrowForward  /></button>
<p className='text-[40px]'>Master your technique, build unparalleled <br /> endurance, and conquer every stroke with <br /> expert, one-on-one coaching</p>

      </div>
    </div>
  )
}
