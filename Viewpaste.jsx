import React, {useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteslice';

const viewpaste = () => {

  const {id} = useParams(); 

  const allPastes = useSelector((state) => state.paste.pastes)

  const paste = allPastes.find((p) => p._id === id);
  console.log("properties", paste)

  return (
       <div>
      <div className='flex justify-center gap-4'>
     <input
     className='h-15 w-100 mt-6 bg-emerald-950 text-amber-50 hover:border-amber-50 placeholder:text-amber-50 placeholder:p-2 rounded-2xl'
      disabled
      type='text'
      placeholder='Enter Title...'
      value={paste?.title}
      onChange={(e) => setTitle(e.target.value)}
     />


   
    </div>
    <div className='flex justify-center mt-6'>
      <textarea className='w-200 h-130 border-2 rounded-2xl p-2'
       disabled
      value={paste?.content}
      placeholder='Enter Content Here...'
      onChange={(e) => setValue(e.target.value)}
     >
      </textarea>
    </div>
    </div>
  )
}

export default viewpaste
