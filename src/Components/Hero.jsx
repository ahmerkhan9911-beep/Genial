import React from 'react'

function Hero() {
  return (
  <div className="hero min-h-[60vh] relative">
  <div className="flex items-center mainWidth">
    <div className='w-[45%]'>
      <h1 className="text-5xl font-bold">Own The Moment, Not The Car!</h1>
      <p className="py-6">
        It should be noted that although application software is thought of as a program, it can be anything that runs on a computer.
      </p>
      <div className="searchBtn flex relative h-[70px] shadow-[0_7px_25px_rgba(0,0,0,0.08)]">
      <input className='w-[100%] px-5' type="text" placeholder='Enter Email Address'/>
      <button className="absolute px-10 h-[100%] right-0 btn bg-[#ff3366] text-white">Get Started</button>
      </div>
    </div>
    <img className='absolute right-8'
      src="hero.png"
    />
  </div>
</div>
  )
}

export default Hero