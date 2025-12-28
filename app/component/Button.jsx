"use client"
import { useRouter } from 'next/navigation'
import React from 'react'

const Button = ({children}) => {
    const router = useRouter();
    const handleClick = () =>{
        router.push('/dashboard/contact')
    }
  return (
    <button onClick={handleClick} className='mt-6 bg-blue-500 px-4 py-2 rounded text-gray-50 cursor-pointer hover:bg-blue-700 transition'>{children}</button>
  )
}

export default Button