import React, { useState } from 'react'
import tod from "./Todo.module.css"
const Todo = () => {

    const[newtodos,setNewtodos]=useState("")
    const[todo,setTodo]=useState([])
    const HandleSubmit=(e)=>{
        e.preventDefault();
     if(newtodos){
        setTodo([...todo,{text:newtodos,completed:false}]);
        setNewtodos("")
     }
    }
    const HandleDelete=(index)=>{
     const newtod = todo.filter((_, i) =>  i !== index);
        setTodo(newtod);
    // const newtod=[...todo]
    // newtod[index].completed=!newtod[index].completed
    // setTodo(newtod)
  }
  return (
    <div>
      <h1>Todo App</h1>
      <form  onSubmit={HandleSubmit}>
        <input type="text" placeholder='Add new Todo' value={newtodos} 
        onChange={(e)=>{setNewtodos(e.target.value)}} />
        <button type='submit'>Add</button>
      </form>

      <ul style={todo.Todo}>
      {todo.map((value,index)=>(
           <li className={tod.List}  key={index}>
            <span  style={{textDecoration:value.completed? "line-through":"none"}}>{value.text}</span>
            
            <button className={tod.deleteBtn} key={index}  onClick={()=>{
                HandleDelete(index)
            }}>Delete</button>
           </li>
      ))}
     
      </ul>
    </div>
    
  )
}

export default Todo
