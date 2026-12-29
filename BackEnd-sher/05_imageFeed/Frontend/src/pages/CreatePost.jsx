import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router';

const CreatePost = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    console.log(Object.fromEntries(formData));

    axios.post("http://localhost:3000/create-post", formData).then((res) => {
      e.target.reset();
      navigate("/feed");
    })
    .catch((err) => {
      console.log(err);
      alert("Error Creating post")
    })
  }

  return (
    <section className='flex flex-col items-center bg-gray-50 justify-center h-screen w-screen '>
        <h1 className='text-2xl font-bold tracking-wider mb-5'> Create Post</h1>

        <form onSubmit={handleSubmit} className='flex flex-col my-5 rounded-2xl items-center justify-center bg-white p-5 border-none shadow-sm shadow-gray-900 gap-5 ' action="">
            <input className='w-75 bg-gray-100 my-2 p-5 border-2 border-gray-300 rounded-xl' type="file" name='image' accept='image/*' />
            <input className='w-75 bg-gray-100 my-5 p-5 border-2 border-gray-300 rounded-xl' type="text" name='caption' placeholder='Enter Caption' required />
            <button className='px-5 cursor-pointer active:scale-95 py-3 bg-blue-600 text-white border-none rounded-xl' type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost