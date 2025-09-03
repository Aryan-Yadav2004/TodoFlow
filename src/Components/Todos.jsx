import React, { useContext, useState } from 'react'
import { Mode } from './Context';
import Todo from './Todo';
function Todos({todos, onDeleteClick, onChangeClick,onChangeStatus, page}) {
  const dark = useContext(Mode);
  const [isAll,setIsAll] = useState(true);
  const [isActive,setIsActive] = useState(false);
  const [isComplete,setIsComplete] = useState(false);

  function handleAllClick(){
    setIsAll(true);
    setIsActive(false);
    setIsComplete(false);
  }
  function handleActiveClick(){
    setIsAll(false);
    setIsActive(true);
    setIsComplete(false);
  }
  function handleCompleteClick(){
    setIsAll(false);
    setIsActive(false);
    setIsComplete(true);
  }
  // const filteredTodos = todos.filter((t)=>{
  //   if(isAll){
  //     return true;
  //   }
  //   else if(isActive){
  //     return !t.complete;
  //   }
  //   else if(isComplete){
  //     return t.complete;
  //   }
  //   return true;
  // });
  return (
    <div className='w-2xl p-0 min-h-fit bg-transparent flex flex-col justify-start items-center gap-4 pb-8'>
      {/* <div className={`w-2xl h-14 flex flex-row justify-around items-center ${dark? 'bg-gray-800/50 border-gray-700/50':'bg-white/70 border-white/50'} backdrop-blur-lg rounded-2xl`}>
        <button className={`w-20 h-11  ${isAll? (dark ? 'text-white bg-gradient-to-r from-purple-600 to-pink-600 ' : 'text-white bg-gradient-to-r from-blue-600 to-purple-600'):`${dark?'text-white':'text-black'} bg-transparent`} text-xl  font-bold rounded-xl cursor-pointer`} onClick={handleAllClick}>All</button>
        <button className={`w-24 h-11  ${isActive? (dark ? 'text-white bg-gradient-to-r from-purple-600 to-pink-600 ' : 'text-white bg-gradient-to-r from-blue-600 to-purple-600'):`${dark?'text-white':'text-black'} bg-transparent`} text-xl  font-bold rounded-xl cursor-pointer`}onClick={handleActiveClick}>Active</button>
        <button className={`w-28 h-11  ${isComplete? (dark ? 'text-white bg-gradient-to-r from-purple-600 to-pink-600 ' : 'text-white bg-gradient-to-r from-blue-600 to-purple-600'):`${dark?'text-white':'text-black'} bg-transparent`} text-xl  font-bold rounded-xl cursor-pointer`}onClick={handleCompleteClick}>Complete</button>
      </div> */}
      {todos.map((t,index)=>{
        return <Todo key={t.id} todo={t} onDeleteClick={onDeleteClick} onChangeClick={onChangeClick} onChangeStatus={onChangeStatus} isVisible={(index >= 3*(page - 1) && index <= (3* (page - 1)) + 2 && index < todos.length)}/> 
      })}
    </div>
  )
}

export default Todos; 