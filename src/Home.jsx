import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='space-y-5 py-50 '>
        <h1 className='flex justify-center text-4xl '>Welcome Test App</h1>
            <div className="card flex justify-center ">
                <Link to='/users'>
                  <button className=' px-6 py-3 bg-blue-600 hover:bg-blue-800 cursor-pointer rounded-4xl text-2xl text-white'>
                  Login
                  </button>
                </Link>
            </div>
    </div>
  )
}

export default Home
