import React, { useState,useRef } from 'react'
import Header from './Header'
import { Mode } from './Context';
import Input from './Input';
import Status from './Status';
import Navigator from './Navigator';
import Todos from './Todos'
function TodoApp() {
  const [theme,setTheme] = useState(false);
  const [todos,setTodos] = useState([]);
  const [count,setCount] = useState(0);
  const [page,setPage] = useState(1);
  if(page != 1 && todos.length <=  (page - 1)*3){
    setPage(page - 1);
  }
  function handleNextClick(){
    console.log("clicked next");
    setPage(page + 1);
  }
  function handlePreviousClick(){
    setPage(page - 1);
  }
  function onChangeStatus(id){
    const newTodos = todos.map((t)=>{
      if(t.id !== id){
        return t;
      }
      else{
        return {id:id,data:t.data,complete:!t.complete};
      }
    });
    console.log("onchange status called");
    setTodos(newTodos);
  }
  function handleAddTodo(data){
    if(data.length === 0) return;
    setCount(count+1);
    setTodos([...todos,{id:count,data:data,complete:false}]);
    console.log("added",data," with id ",count);

  }
  function handleChange(id,data){
    const newTodos = todos.map((t)=>{
      if(t.id===id){
        return {id:id,data:data,complete:t.complete};
      }
      else{
        return {id:t.id,data:t.data,complete:t.complete};
      }
    });
    console.log("changin to",data);
    setTodos(newTodos);
  }
  function handleDelete(id){
    const newTodos = todos.filter((t)=>{
      if(id !== t.id){
        return t;
      }
    });
    setTodos(newTodos);
    console.log("delete called");
  }
  return (
    <Mode.Provider value ={theme}>
      <div className={`w-full  min-h-screen bg-gradient-to-br ${!theme ? 'from-blue-50 via-purple-50 to-pink-50': 'from-gray-900 via-purple-800 to-gray-800'} flex flex-col items-center gap-3 pb-8 overflow-hidden`}>
        <Header onThemeChange={()=>{setTheme(!theme)}}/>
        <Input onAddClick={handleAddTodo}/>  
        <Status todos={todos}/>
        <Navigator page={page} n={todos.length} onNextClick={handleNextClick} onPreviousClick={handlePreviousClick} />
        <Todos todos={todos} onChangeClick={handleChange} onDeleteClick={handleDelete} onChangeStatus={onChangeStatus} page={page}/>
      </div>
    </Mode.Provider>
   
  )
}

export default TodoApp;