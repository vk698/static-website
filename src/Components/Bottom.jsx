import React from 'react'

export default function Bottom() {
  return (
    <div className='bg-[#ededed] w-screen h-screen mb-1 flex flex-col'>
        <div className='bg-[#ededed] h-[92%] w-screen flex'>
            <div className='h-[100%] w-[22%] flex flex-col justify-between'>
                 <div className='flex flex-col justify-center items-center text-2xl mt-100'>
                    <p className='text-4xl'>LOCATION</p><br />
                    <p>500 Terry Francine St</p>
                    <p>San Francisco, CA 94158</p>
                     
                     <a className='mt-90 text-gray-600' href="">Accessibility statement</a>
                </div>
            </div>
            <div className=' h-[100%] w-[56%]  border-l border-dashed border-r border-gray-500 flex flex-col  items-center'>
                <p className='text-2xl  mt-40'>Aqua Flow Dyanamics</p>
                <p className='text-8xl font-stretch-50% mt-20'>Unlocking human</p>
                <p className='text-8xl font-stretch-50%' >aquatic potential through</p>
                <p className='text-8xl font-stretch-50%'>synergy of technique,</p>
                <p className='text-8xl font-stretch-50%'>strength, and mindset</p>
            
                <a className='text-gray-600 text-2xl mt-60'>Terms & Conditions</a>

            </div>
            <div className='h-[100%] w-[22%] flex flex-col justify-between'>
                 <div className='flex flex-col justify-center items-center text-2xl mt-100'>
                    <p className='text-4xl'>CONNECT</p><br />
                    <p>Tel 123-456-7890</p>
                    <p>info@mysite.com</p>
                   <a  className='text-gray-600 text-2xl mt-90' href="">Privacy Policy</a>
                </div>
            </div>
          
          
        </div>



        <div className='bg-red-600 w-screen h-[8%] text-white flex justify-center items-center [word-spacing:15px] text-3xl'>
            <h1> © 2035 AquaFlow Dynamics. Powered and secured by Wix</h1>
        </div>
    </div>
  )
}
