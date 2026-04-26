import React from 'react'

export default function WMCS() {
  return (
    <div className='flex flex-col justify-between p-10'>
        <h1 className='text-[70px] font-semibold'>What My Clients Say</h1>
        <div className='p-5 flex bg-[#194535] h-50 text-white text-3xl justify-between mt-10 '>
            <p>01</p>
            <p> "Lisa's technical feedback is second to <br />none. I dropped my lap times <br />significantly after just a few sessions."</p>
            <p>Ariel Katz</p>
        </div>
            <div className='p-5 flex bg-[#194535] h-50 text-white text-3xl justify-between mt-10 '>
            <p>02</p>
            <p> "I finally feel confident in the water. Her <br />patient and encouraging approach<br />smade all the difference."</p>
            <p>Amélie Dubois</p>
        </div>
            <div className='p-5 flex bg-[#194535] h-50 text-white text-3xl justify-between mt-10'>
            <p>03</p>
            <p> "The open water training was a game- <br />changer for my triathlon performance.<br />Highly recommended."</p>
            <p>Kaito Tanaka</p>
        </div>
      
    </div>
  )
}
