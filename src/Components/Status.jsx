import React, { useContext } from 'react'
import { Mode } from './Context';
function Status({todos}) {
  const dark = useContext(Mode);
  function calcActiveTodos(){
    let count = 0;
    todos.forEach(element => {
      if(element.complete === false){
        count++;
      }
    });
    return count;
  }
  const totalTodos = todos.length;
  const activeTodos = calcActiveTodos();
  const completedTodos = totalTodos - activeTodos;
  return (
    <div className={`w-100  md:w-2xl  md:h-24  sm:w-xl sm:h-30 bg-transparent  flex flex-row  justify-between items-center `}>
      <div className={`md:w-52 md:h-20 sm:w-44 w-30 h-20 ${dark?'bg-gray-800/50 border-gray-700/50':'bg-white/70 border-white/50'} rounded-xl flex flex-col justify-center items-center`}>
        <h1 className='text-4xl font-bold text-blue-400'>{totalTodos}</h1>
        <h2 className={`${dark?'text-white':'text-gray-600'}`}>Total</h2>
      </div>
      <div className={`md:w-52 md:h-20 sm:w-44 w-30 h-20 ${dark?'bg-gray-800/50 border-gray-700/50':'bg-white/70 border-white/50'} rounded-xl flex flex-col justify-center items-center`}>
        <h1 className='text-4xl font-bold text-orange-400'>{activeTodos}</h1>
        <h2 className={`${dark?'text-white':'text-gray-600'}`}>Active</h2>
      </div>
      <div className={`md:w-52 md:h-20 sm:w-44 w-30 h-20 ${dark?'bg-gray-800/50 border-gray-700/50':'bg-white/70 border-white/50'} rounded-xl flex flex-col justify-center items-center`}>
        <h1 className='text-4xl font-bold text-green-400'>{completedTodos}</h1>
        <h2 className={`${dark?'text-white':'text-gray-600'}`}>Completed</h2>
      </div>
    </div>
  )
}

export default Status;