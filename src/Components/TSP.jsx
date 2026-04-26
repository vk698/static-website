import React from 'react'

export default function TSP() {
  return (
    <div className='flex flex-col p-5'>
      <div className=' w-screen h-90 '>
<p className='text-[70px] font-semibold mt-20 '>Tailored Swimming</p>
<p className='text-[70px] font-semibold mt-[-45px] '>Programs</p>
<p className='mt-5 text-2xl'>Sessions designed for your specific goals</p>
      </div>
      <div className='w-full h-300 flex justify-between mt-20'>
        <div className='flex flex-col  w-[32%] h-[70%] justify-around border border-gray-300'>
            <img className='hover:brightness-70 -mt-3.5' src="https://static.wixstatic.com/media/c837a6_54defba819444b868490a0a16f487b4a~mv2.jpg/v1/fill/w_587,h_587,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_54defba819444b868490a0a16f487b4a~mv2.jpg" alt="" />
          <a className='text-2xl hover:text-gray-400 p-2' href="">Competitive Stroke Correction</a>
          <p className='p-2'>Refine your butterfly, backstroke, breaststroke, or freestyle for a competitive edge.</p>
          <p className='p-2'>50 EUR</p>
          <button className='bg-red-500 text-white h-10 w-40 hover:bg-red-800 hover:underline ml-2 border border-red-600 ' >Book Now</button>
        </div>
        <div className='flex flex-col  w-[32%] h-[70%] justify-around border border-gray-300'>
            <img className='hover:brightness-70 -mt-4' src="https://static.wixstatic.com/media/c837a6_aa73581abf7846ba8acb10ab0045c50a~mv2.png/v1/fill/w_587,h_587,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_auto/c837a6_aa73581abf7846ba8acb10ab0045c50a~mv2.png" alt="" />
             <a className='text-2xl p-2  hover:text-gray-400' href="">Beginner Water Confidence</a>
          <p className='p-2'>Build a strong and safe foundation in the water.</p>
          <p className='p-2'>60 EUR</p>
          <button className='bg-red-500 text-white h-10 w-40  hover:bg-red-800 hover:underline ml-2' >Book Now</button>
        </div>
        <div className='flex flex-col w-[32%] h-[70%] justify-around border border-gray-300'>
            <img className='hover:brightness-70 -mt-3.5 ' src="https://static.wixstatic.com/media/c837a6_417a6384e3744817a712eb07f42a9078~mv2.jpg/v1/fill/w_587,h_587,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_417a6384e3744817a712eb07f42a9078~mv2.jpg" alt="" />
                <a className='text-2xl p-2  hover:text-gray-400' href="">Endurance & Open Water Skills</a>
          <p className='p-2'>Develop the stamina and technique for long-distance swimming and open water challenges.</p>
          <p className='p-2'>80 EUR</p>
          <button className='bg-red-500 text-white h-10 w-40  hover:bg-red-800 hover:underline ml-2' >Book Now</button>

        </div>

      </div>
    </div>
  )
}
