import React, { useContext,useState } from 'react'
import { Mode } from './Context';
function Input({onAddClick}) {
  const dark = useContext(Mode); 
  const [data,setData] = useState(""); 
  return (
    <form  className={`w-100 h-17  md:w-2xl sm:w-xl sm:h-20 md:h-24 flex flex-row justify-around items-center ${dark? 'bg-gray-800/50 border-gray-700/50':'bg-white/70 border-white/50'} backdrop-blur-lg rounded-2xl shadow-2xl`} 
    onSubmit={(e)=>{
      e.preventDefault();
      onAddClick(data);
      setData("");
      }}>
        <input type='text' value={data} placeholder='What needs to be done?' className={`md:w-120 sm:w-102 w-72 h-9  px-2 sm:h-12 md:h-14 border-2 sm:rounded-xl rounded-md outline-none  ${dark?'bg-gray-7get.value00/50 border-gray-600 text-white placeholder-gray-400 ':'bg-white/50 border-gray-200 text-gray-800 placeholder-gray-500'}`} onChange={(e)=>{setData(e.target.value)}}/>
        <button type='submit' className={`w-18 h-9     sm:w-27 md:w-32 md:h-14 sm:h-12 bg-gradient-to-r ${dark ? 'from-purple-600 to-pink-600' : 'from-blue-600 to-purple-600'} sm:text-2xs text-xl text-white font-bold sm:rounded-xl rounded-md cursor-pointer`}>+ Add</button>
    </form>
  )
}

export default Input;