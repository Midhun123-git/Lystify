import React from 'react'
import { BsBag } from "react-icons/bs";
const Login = () => {
  return (
    <div>
        <header className='flex flex-row justify-between mt-5 items-center'>
          <div className='flex flex-row gap-3 items-center'>
              <div className='h-[58px] w-[58px] rounded-full bg-[blue]'>

                 
              </div>
              <p className='font-[700] text-[#000000] font-bold text-[34px]'>
                Listify 
              </p>
          </div>
          <div className='flex flex-row gap-30 mr-8 '>
            <p className='text-[#000000] font-[400] font-Regular text-[14px]'>About Us</p>
          <p className='text-[#000000] font-[400] font-Regular text-[14px]'>Contact</p>
          </div>
        </header>
    </div>
  )
}

export default Login