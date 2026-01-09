import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {
    const [text, settext] = useState('');
    const dispatch = useDispatch();
    const fromHandler = (e) =>{
        e.preventDefault();
        dispatch(setQuery(text))
        settext('');
    }
  return (
    <div>
      <form onSubmit={(e)=>{
        fromHandler(e);
      }} className='p-10 flex gap-5 bg-amber-800 '>
        <input onChange={(e)=>{
            settext(e.target.value);
        }} className='w-full bg-black px-4 py-2 rounded' type="text" placeholder='Search something...' value={text} />
        <button className='bg-emerald-500 font-bold px-5 py-3 rounded-sm cursor-pointer active:scale-97'>Search</button>
      </form>
    </div>
  )
}

export default SearchBar
