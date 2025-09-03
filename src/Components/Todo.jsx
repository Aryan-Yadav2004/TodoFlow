import React, { useContext, useState } from 'react'
import { Mode } from './Context';
import checkBox from './checkBox.png';
import save from './save.png';
import Delete from './Delete.png';
import edit from './edit.png';
function Todo({todo, onDeleteClick, onChangeClick, onChangeStatus, isVisible}) {
  const [toEdit,setToEdit] = useState(false);
  const [isComplete,setIsComplete] = useState(false);
  const dark = useContext(Mode);
  const [currData,setCurrData] = useState(todo.data);
  function handleSubmit(e){
    e.preventDefault();
    if(e.target.value === '') return;
    onChangeClick(todo.id,currData);
    setToEdit(!toEdit);
  }
  return (
    <div className={`w-100 md:w-2xl sm:w-xl p-4 h-14 ${isVisible?'flex flex-row justify-${toEdit?"start":"around"} items-center':'hidden'} cursor-pointer ${dark? 'bg-gray-800/50 border-gray-700/50':'bg-white/70 border-white/50'} backdrop-blur-lg hover:shadow-2xl hover:-translate-y-1.5 active:-translate-y-1.5 rounded-2xl transition-all duration-200`}>
        {!toEdit && <button className={`cursor-pointer transition-all basis-6  duration-300 w-6 h-6 rounded-full border-2 hover:border-green-500 ${isComplete?'bg-green-500':'bg-transparent'} ${dark?(isComplete?'border-green-500':'border-gray-500'):(isComplete?'border-green-500':'border-gray-300')} flex justify-center items-center`} onClick={()=>{setIsComplete(!isComplete);onChangeStatus(todo.id);}} >{isComplete && <img src={checkBox}/>}</button>}
        {!toEdit && <h2 className={`transition-all duration-300 basis-50  md:basis-100 sm:basis-85 w-2xs  text-xl font-serif ${isComplete? (dark?'text-white line-through':'text-gray-400 line-through'):(dark?'text-white':'text-black')}`}>{todo.data}</h2>}
        {toEdit && <form id={todo.id} onSubmit={handleSubmit} className='p-3 flex basis-100  flex-row justify-around items-center'>
          <input type="text" value={currData} placeholder='Enter edited todo' onChange={(e)=>{setCurrData(e.target.value)}} className={` sm:w-127  sm:p-3 p-2 sm:h-12 h-10 border-2 rounded-xl outline-none  ${dark?'bg-gray-7get.value00/50 border-gray-600 text-white placeholder-gray-400 ':'bg-white/50 border-gray-200 text-gray-800 placeholder-gray-500'}`} />
          <button type='submit' className={`cursor-pointer p-3 bg-transparent`} ><img src={save}  /></button>
        </form>}
        {!toEdit && <button className={`cursor-pointer p-3 bg-transparent`} onClick={()=>{setToEdit(!toEdit)}}><img src={edit} /></button>}
        {!toEdit && <button className={`cursor-pointer p-3 bg-transparent`} onClick={()=>{onDeleteClick(todo.id)}}><img src={Delete} /></button>}
    </div>
  )
}

export default Todo;