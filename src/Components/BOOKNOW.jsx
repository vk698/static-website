import React from 'react'
import { Link } from 'react-router-dom'

export default function BOOKNOW() {
  return (
    <div className='bg-[url("https://static.wixstatic.com/media/c837a6_1b054c9fc9584cb7b07b11b8f2a9778e~mv2.jpg/v1/fill/w_1839,h_922,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_auto/c837a6_1b054c9fc9584cb7b07b11b8f2a9778e~mv2.jpg")] bg-center bg-cover h-screen flex flex-col text-white justify-center items-center' > 
      <p className='text-9xl' >BOOK NOW</p>
      <p className='mt-10 text-4xl'>Choose your program and reserve a time instantly</p>
      <p className='text-4xl'>through our online schedule</p>
      <Link to={"/Home"}>
      <a className='mt-30 hover:underline h-18 w-90 bg-red-600 flex justify-center items-center text-3xl [word-spacing:15px] font-stretch-50%' href="">BOOK YOUR SESSION</a>
      </Link>
      
    </div>
  )
}
