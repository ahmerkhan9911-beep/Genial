import React from 'react'
const navLinks = ["Home","Services","How It works","Pricing","Contact"]

function Navbar() {
  return (
    <div>
      <div className="navbar mainWidth py-6">
        <div className="flex-1">
          <a><img src="/logo.png" alt="" /></a>
        </div>

        <div className="flex items-center gap-5">
          <ul className="flex px-1 text-[16px] font-[600] gap-10 navLinks">
            {navLinks.map((mereLinks, i) => (
              <li key={i} className="relative flex justify-center group">
                <a className="z-10 cursor-pointer relative inline-block">
                  {mereLinks}
                </a>

                {/* underline */}
                <div
                  className="
                    absolute left-0 bottom-0 h-[10px] w-full
                    bg-[url('/color-bar.png')] bg-center bg-cover
                    opacity-0 group-hover:opacity-100
                    transition-all duration-300 ease-out
                    pointer-events-none
                  "
                />
              </li>
            ))}
          </ul>

          <button className="bg-[#ff3366] text-white py-2 px-8 rounded-full">Sign In</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
