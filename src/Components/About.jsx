import React from 'react'

export default function About() {
  return (
    <div className='bg-[#ededed] 2h-screen w-screen flex flex-col items-center justify-between '>
      <p className='text-[80px] font-medium font-sans py-20'>Meet Lisa Tall</p>
      <img src="https://static.wixstatic.com/media/84770f_477cbfb650774bb4bbdb16d52264073a~mv2.jpg/v1/fill/w_558,h_674,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE_edited.jpg" alt="" />
      <div className='my-15 text-[20px] flex flex-col items-center text-gray-500'>
        <p>A former competitive champion, I translate years of elite</p>
        <p>experience into personalized coaching that unlocks</p>
        <p>your true aquatic potential. My passion is seeing you</p>
        <p>achieve your goals, whether you're taking your first</p>
        <p>strokes or chasing a new personal best.</p>
      </div>
    </div>
  )
}
