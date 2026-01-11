import React from 'react'
import { HiOutlineMenuAlt4 } from "react-icons/hi";


const Navbar = () => {
  return (
    <div className="bg-transparent p-4 text-white">
      <div className="container mx-auto flex justify-between ">
        <h1 className=" text-5xl font-bold"> Care</h1>
        <h1 className=" text-4xl font-bold"><HiOutlineMenuAlt4 />
</h1>
          <nav className=" right-10  ">
  <ul className="flex flex-col items-end  font-bold text-white text-xl tracking-widest">
    <li className="cursor-pointer hover:text-gray-300">HOME</li>
    <li className="cursor-pointer hover:text-gray-300">SERVICE</li>
    <li className="cursor-pointer hover:text-gray-300">ABOUT</li>
    <li className="cursor-pointer hover:text-gray-300">CONTACT</li>
  </ul>
</nav>
      </div>
    </div>
  )
}

export default Navbar