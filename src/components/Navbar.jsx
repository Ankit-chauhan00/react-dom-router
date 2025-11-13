import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
         <div className="navbar flex justify-between bg-[#9dbebb]  h-25 items-center" >
            <h2 className='text-2xl ml-10 border-2 px-4 py-2 rounded font-stretch-150% bg-[#FFEFD3] hover:scale-95' >Ankit Chauhan</h2>
            <div className='flex justify-between gap-5 mr-20 text-xl'>
                <Link className='border-2 px-2 py-1 rounded hover:scale-110 bg-[#FFEFD3] font-stretch-125%' to='/'>Home</Link>
                <Link className='border-2 px-2 py-1 rounded hover:scale-110 bg-[#FFEFD3] font-stretch-125%' to='/contacts'>Contacts</Link>
                <Link className='border-2 px-2 py-1 rounded hover:scale-110 bg-[#FFEFD3] font-stretch-125%' to='about'>About</Link>
                <Link className='border-2 px-2 py-1 rounded hover:scale-110 bg-[#FFEFD3] font-stretch-125%' to='/product'>Product</Link>
            </div>
        </div>
    </div>
  )
}

export default Navbar