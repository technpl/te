import React, {useState, useEffect} from 'react'
import { dummyPublishedImages } from '../assets/assets'
import  Loading from './Loading'

const Community = () => {
const [images, setImages] = useState([])
const [loading, setLoading] = useState(true)

const fetchImages = async () => {
  setImages(dummyPublishedImages)
  setLoading(false)
}

useEffect(() => {
  fetchImages()
}, [])

if(loading) return <Loading />

  return (
    <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-scroll'>

      <h2 className='text-xl font-semibold mb-6 text-gray-500 dark:text-purple-100'>Community Images</h2>
        
        {images.length > 0 ? (
          <div className='flex flex-wrap gap-4 max-sm:justify-center'>
{images.map((item, index) => (
  <a
    href={item.imageUrl}
    key={index}
    target='_blank'
    rel='noopener noreferrer'
    className='relative group overflow-hidden'
  >
    <img
      src={item.imageUrl}
      alt=""
      className='w-full h-40 md:h-50 2xl:h-62 object-cover transform transition-transform duration-300 ease-in-out group-hover:scale-105'
    />
    <p className='absolute bottom-0 right-0 text-xs bg-black/50 backdrop-blur text-white px-4 py-1 rounded-tl-xl opacity-0 group-hover:opacity-100 transition duration-300'>
      Created by : {item.username}
    </p>
  </a>
))}            </div>
        ) : (
          <p className='text-center text0gray-500 dark:text-purple-200 mt-10'>Sorry No Images here</p>
        )}

        </div>
  )
}

export default Community