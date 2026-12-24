import React, { useState } from 'react'
import './TodoList.css'

export default function TodoList({todos,deleteTask,toggleTask}) {
    const [deletedId,setId] = useState("");

    function removeTask(id){
      document.getElementById("confirming_Section").style.display = "block";
      setId(id);
    }

    function SureToDelete(id){
      deleteTask(id);
      document.getElementById("confirming_Section").style.display = "none";
    }

    function CloseButtons(){
      document.getElementById("confirming_Section").style.display = "none";
    }
    
    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <div className="todo-item" key={todo.id} onDoubleClick={() => toggleTask(todo.id)}>
                    <div className="todo-left">
                        <span className={`todo-check ${todo.hasCompleted ? "completed" : ""}`}>
                            {todo.hasCompleted ? "✅" : "❌"}
                        </span>

                        <span style={{color : "#b2b2b2"}}>
                            {todo.title}
                        </span>
                    </div>

                    <button onClick={() => removeTask(todo.id)} className="delete-icon"><span>🗑</span></button>
                </div>
            ))}   


            <div id='confirming_Section'>
              <h2>Are Sure You Want To Delete This Task</h2>
              <div id='buttons'>
                <button onClick={() => SureToDelete(deletedId)} id='yes'>Delete</button>
                <button onClick={CloseButtons} id='no'>Return</button>
              </div>
            </div>
        </div>
    )
}