import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Feed = () => {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios.get("http://localhost:3000/posts").then((res) => {
            setPosts(res.data.posts)
        } )
    },[])

  return ( 
  
  <div className=' bg-gray-200 p-5'> 
  <div className='flex flex-wrap h-full items-center justify-start  pl-15 gap-x-15 gap-y-8 w-full p-5'>
    {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className='bg-white p-5 rounded-2xl shadow-md shadow-gray-950 w-100 mb-5'>
                        <img className='max-w-full w-full h-150 object-cover rounded-2xl mt-2.5' src={post.image} alt="" />
                        <p className='text-xl mb-2.5 font-bold tracking-wider '>{post.caption}</p>
                    </div>
                ))
            ) : ( <h1 className='text-3xl font-bold tracking-wider '> No posts available</h1> )
    }
  </div>
    
    </div>
    )
  
}

export default Feed