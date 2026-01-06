import React from 'react'
import { fetchGIF, fetchPhotos, fetchVideos } from './api/mediaApi'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <button className='bg-emerald-600 px-4 py-2 rounded-sm m-5 cursor-pointer active:scale-97' onClick={()=>{
        fetchPhotos('cat')
      }}>Get Photos</button>

      <button className='bg-emerald-600 px-4 py-2 rounded-sm m-5 cursor-pointer active:scale-97' onClick={()=>{
        fetchVideos('cat')
      }}>Get Videos</button>

      <button className='bg-emerald-600 px-4 py-2 rounded-sm m-5 cursor-pointer active:scale-97' onClick={()=>{
        fetchGIF('cat')
      }}>Get GIFs</button>
    </div>

    
  )
}

export default App
