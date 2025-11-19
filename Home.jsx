import React, {useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteslice';

const Home = () => {
const [title, setTitle] = useState('');
const [value, setValue] = useState('');
const [searchParams, setSearchParams] = useSearchParams('');
const pasteId = searchParams.get("pasteId");
const dispatch = useDispatch();
const allPastes = useSelector((state) => state.paste.pastes);


useEffect(() => {
  if(pasteId) {
    const paste = allPastes.find((p) => p._id === pasteId);
    setTitle(paste.title);
    setValue(paste.content);
  }
})

function createpaste() {
  const paste = {
    title: title,
    content: value,
    _id: pasteId || Date.now().toString(36),createdAt:new Date().toISOString(),
  }

  if(pasteId){
    //update
    dispatch(updateToPastes(paste));
  }
  else{
    //create
    dispatch(addToPastes(paste));
  }
  //after creation of paste
  setTitle('');
  setValue('');
  setSearchParams({});
}

  return (
    <div>
      <div className='flex justify-center gap-4'>
     <input
     className='h-15 w-100 mt-6 bg-emerald-950 text-amber-50 hover:border-amber-50 placeholder:text-amber-50 placeholder:p-2 rounded-2xl'
      type='text'
      placeholder='Enter Title...'
      value={title}
      onChange={(e) => setTitle(e.target.value)}
     />

     <button onClick={createpaste} className='text-white bg-black h-15 w-50 rounded-4xl mt-6 hover:cursor-pointer hover:shadow-md'>
    {
      pasteId ? "Update Paste" : "Create Paste"
    }
     </button>
    </div>
    <div className='flex justify-center mt-6'>
      <textarea className='w-200 h-130 border-2 rounded-2xl p-2'
      value={value}
      placeholder='Enter Content Here...'
      onChange={(e) => setValue(e.target.value)}>

      </textarea>
    </div>
    </div>
  );
};

export default Home
