import React, { useContext, useState } from 'react';
import check from './check.png'; // <-- correct path
import { Mode } from './Context';
import light_mode from './light_mode.png';
import dark_mode from './dark_mode.png';
function Header({onThemeChange}) {

  const dark = useContext(Mode);
  console.log(dark);
  return (
    <>
      <div className="w-full px-4 pt-8 bg-transparent flex flex-col justify-start items-center gap-2 sm:gap-4 relative">
        <div className={`w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r ${dark ? 'from-purple-600 to-pink-600' : 'from-blue-600 to-purple-600'} rounded-2xl shadow-xl flex flex-col justify-center items-center`}>
          <img src={check} alt="Check icon" className='w-6 h-6 sm:w-8 sm:h-8' />
        </div>
        <h1 className={`text-3xl sm:text-3xl md:text-5xl font-extrabold ${dark ? 'text-white':'text-black'}`}>
            Todo<span className={`bg-gradient-to-r  ${dark ? 'from-purple-600 to-pink-600' : 'from-blue-600 to-purple-600'} bg-clip-text text-transparent`} >Flow</span>
        </h1>
        <h2 className={`sm:text-xl md:text-2xl ${dark ? 'text-white':'text-gray-500'}`}>Organise your life, one task at a time</h2>
        <button className={`p-3  rounded-full ${dark ? 'bg-gray-800':'bg-white'} hover:scale-100 shadow-lg cursor-pointer absolute top-4 right-4  sm:right-8`} onClick={onThemeChange}>
          <img className='w-5 h-5' src={ dark ? light_mode : dark_mode } alt="theme Icon" />
        </button>
      </div>
      
    </>
  );
}

export default Header;
