import React, { useContext } from 'react'
import { Mode } from './Context'
function Navigator({page, n, onNextClick, onPreviousClick}) {
  const dark = useContext(Mode);
  const disabledNext = (n <= page*3);
  const disabledPrev = (page === 1);
  return (
    <div className='w-48   h-15 flex flex-row justify-around items-center bg-transparent'>
        <button className={`${(page===1)? 'disabled:cursor-not-allowed disabled:opacity-50':''}  ${dark?'bg-gray-800/50 border-gray-700/50 text-white':'bg-white/70 border-white/50 '} w-10 h-10 pb-1  outline-none text-2xl hover:scale-95 active:translate-y-0.5 font-medium rounded-xl cursor-pointer `} onClick={onPreviousClick} disabled={disabledPrev} >{"<"}</button>
        <h2 className={`w-10 h-10 pb-1  outline-none text-2xl  font-medium rounded-xl flex flex-row justify-center items-center ${dark?'bg-gray-800/50 border-gray-700/50 text-red-200':'bg-white/70 border-white/50 text-red-400'}`} >{page}</h2>
        <button className={`${(n <= page*3)?'disabled:cursor-not-allowed disabled:opacity-50':''} ${dark?'bg-gray-800/50 border-gray-700/50 text-white':'bg-white/70 border-white/50'} w-10 h-10 pb-1  outline-none text-2xl hover:scale-95 active:translate-y-0.5 font-medium rounded-xl cursor-pointer `} onClick={onNextClick} disabled={disabledNext}>{">"}</button>
    </div> 
  )
}

export default Navigator;