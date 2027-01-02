import React from 'react'
import loginImg from './login-left-img.webp'
import InputBox from './InputBox'
import Button from './Button'

function Login() {
  return (
    <div className='flex'>
    <div className='bg-[#000000] w-1/2 h-screen flex flex-col justify-center items-center'>
      <div className=' p-2 w-4/5'>
        <h1 className='text-white text-3xl text-center font-medium'>See everyday moments from</h1>
        <h1 className='text-white text-3xl text-center mt-5 font-medium'>your <span className='text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600'>close friends.</span></h1>
      </div>
      <div className='w-4/5 h-1/2 p-10'>
        <img src={loginImg} alt="" className='w-full h-full object-cover'/>
      </div>
    </div>

    <div className='bg-[#2c2e2d] w-1/2 text-white'>
      <div className='flex flex-col gap-4 mt-10 p-8 text-center'>
      <h2 className='font-bold'>Login in to Instagram</h2>
        
        <InputBox 
        placeholder="Mobile number, username or email"
        type="text"
        className='border rounded-2xl p-3 w-4/4 border-gray-500 focus:outline-none focus:ring-0 hover:border-white cursor-pointer'
        />
        <InputBox 
        placeholder="password"
        type="password"
        className='border rounded-2xl p-3 w-4/4 border-gray-500 focus:outline-none focus:ring-0 hover:border-white cursor-pointer'
        />


      <button
      className='w-4/4 rounded-full p-2 bg-blue-700 cursor-pointer hover:bg-blue-600'
      >Log in</button>
      <Button
      className="w-4/4 rounded-full p-2  text-white cursor-pointer hover:bg-gray-600"
      children="Forgotten password?"
      />
      </div>
      <div className='flex flex-col gap-2 p-8 text-center'>

      <Button
      className="w-4/4 rounded-full p-2 bg-gray-700 text-white cursor-pointer hover:bg-gray-600"
      children="Log in with facebook"
      />
      <Button
      className="w-4/4 border rounded-full p-2 text-sky-500 cursor-pointer hover:bg-gray-600"
      children="Create a new account"
      />
      </div>
      <h2 className='text-center mb-2'>Meta</h2>
    </div>
    </div>
  )
}

export default Login
