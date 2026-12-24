import React, { useState } from 'react'
import './TodoForm.css'

export default function TodoForm({addTask}) {

  const [title,setTitle] = useState("");

  function createTask(taskTitle,id,hasCompleted){
    if(title.length > 0){
      const object = {id : id,title : title.charAt(0).toUpperCase() + title.slice(1),hasCompleted : hasCompleted}
      addTask(object);
      document.getElementById("adding").value = "";
    }
  }

  

  return (
        <div className="todo-form">
            <h1>Todo List</h1>

            <div className="todo-input-container">
                <input id='adding' onKeyDown={(e) => {if(e.key === "Enter"){createTask(title, Date.now(), false);}}} 
                  onChange={(e) => {setTitle(e.target.value)}} className='taskName' type="text" placeholder="Add a new task..." />
                <button onClick={() => createTask(title, Date.now(), false)}>ADD</button>
            </div>
        </div>
    )
}