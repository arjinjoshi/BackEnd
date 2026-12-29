import React from 'react'
import { NavLink, Route, Routes } from 'react-router'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'

const App = () => {
  return (
    <div>
        <div className='bg-gray-800 p-5 flex justify-between items-center'>
          <h2 className='text-2xl font-medium tracking-wider text-white'> PostTracker  </h2>
          <div className='flex gap-10 text-xl font-medium justify-center items-center'>
            <NavLink className={({isActive}) => ( isActive ? `bg-blue-600 text-white rounded-lg px-2 py-1` : `text-white`)} to = '/feed' >Home</NavLink>
            <NavLink  className={({isActive}) => ( isActive ? `bg-blue-600 text-white rounded-lg px-2 py-1` : `text-white`)}  to = '/create-post'>Add Post</NavLink>
          </div>
        </div>
      <Routes >
        <Route path = '/create-post' element = {<CreatePost/>}/>
        <Route path = '/feed' element = {<Feed/>}/>
      </Routes>
    </div>
  )
}

export default App