import React from 'react'

export default function Whoitrain() {
  return (
    <div className='flex flex-col bg-[#ffffff] justify-between p-10'>
      <h1 className='text-[80px] font-semibold font-stretch-50%'>Who I Train</h1>
      <div className='flex justify-between'>
        <div className='bg-[#ededed] h-50 w-[32%] p-5 flex flex-col justify-between text-[30px] border-l border-dashed' >
          <p>01</p>
          <p>Kids & beginners</p>
          </div>
       <div className='bg-[#ededed] h-50 w-[32%] p-5 flex flex-col justify-between text-[30px] border-l border-dashed' >
          <p>02</p>
          <p>Adult lap swimmers / fitness</p>
          </div>
           <div className='bg-[#ededed] h-50 w-[32%] p-5 flex flex-col justify-between text-[30px] border-l border-dashed' >
          <p>03</p>
          <p>Triathletes / competitive <br /> swimmers</p>
          </div>
      </div>
       <div className='flex justify-between'>
        <div className=' h-100 w-[32%]  mt-10 ' ><img src="https://static.wixstatic.com/media/c837a6_90d9b83372874f4ebb1acae5f2b772fe~mv2.png/v1/fill/w_280,h_359,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Templates_Gemini%203%20(Nano%20Banana%20Pro)_2026-03-30_13-16-04.png" alt="" /></div>
        <div className=' h-100 w-[32%]  mt-10 flex justify-between' ><img className='w-[49%] h-[90%]' src="https://static.wixstatic.com/media/c837a6_25307cff6e434b139124d8417878ea61~mv2.jpg/v1/fill/w_280,h_359,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(4).jpg" alt="" /><img className='w-[49%] h-[90%]' src="https://static.wixstatic.com/media/c837a6_06c221bfc359489a9bc889498f8c0dd4~mv2.jpg/v1/fill/w_279,h_360,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_06c221bfc359489a9bc889498f8c0dd4~mv2.jpg" alt="" /></div>
        <div className=' h-100 w-[32%]  mt-10 flex justify-end' ><img className='h-[90%]' src="https://static.wixstatic.com/media/c837a6_5f5c238b2943426b88677e29cdc3bb9f~mv2.png/v1/fill/w_280,h_361,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Templates_Gemini%203%20(Nano%20Banana%20Pro)_2026-03-30_13-27-18.png" alt="" /></div>
       </div>
    </div>
  )
}
