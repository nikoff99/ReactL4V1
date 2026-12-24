import React from 'react'
import { useImmer } from 'use-immer'
import TodoForm from './components/TodoFormFiles/TodoForm'
import TodoList from './components/TodoListFiles/TodoList'

export default function App() {
  const [todos, setTodos] = useImmer([
      { id: 1, title: "Write Code", hasCompleted: true },
      { id: 2, title: "Watch Football", hasCompleted: false }
  ])

  const handleTask = (data) => {
    console.log(data);
    setTodos(draft => {
        draft.push(data)
    })
  }
  

  const deleteTask = (id) => { 
      console.log(id)
      setTodos(draft => {
          return draft.filter(todo => todo.id !== id);
      })
  }

  const toggleTask = (id) => {
    setTodos(draft => {
        const task = draft.find(todo => todo.id === id);

        if (task) {
            task.hasCompleted = !task.hasCompleted;
        }
    });
  };

  return (
    <div style={{border : "2px solid #41415a",borderRadius : "12px",padding : "10px"}}>
      <TodoForm addTask = {handleTask}></TodoForm>
      <TodoList todos={todos} deleteTask={deleteTask} toggleTask={toggleTask} />
    </div>
  )
}
