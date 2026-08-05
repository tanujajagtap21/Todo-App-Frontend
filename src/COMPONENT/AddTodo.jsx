import React, { useState } from 'react'
import { addTodo } from '../services/todo.service';

const AddTodo = () => {
  const [ todo, setTodo ] = useState({
    title: "",
    category: "",
    priority: ""
  })

  const submitTodo = (e) => {
    e.preventDefault();
    addTodo(todo.title, todo.category, todo.priority );
    setTodo({
      title: "",
      category: "",
      priority: ""
    })
  }


  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Todo List
          </h2>
          <form onSubmit={submitTodo} className="space-y-4">
            <label htmlFor="">Enter Todo Title</label>
            <input type="text"
              placeholder="Reading a book"
              className="w-full p-3 border rounded-lg" required
              value={todo.title} onChange={(e) => setTodo({...todo, title: e.target.value })}
            />

            <label htmlFor="">Enter Category</label>
            <select
              className="w-full p-3 border rounded-lg" required
              value={todo.category} onChange={(e) => setTodo({ ...todo, category: e.target.value })}
            >
              <option value="">Select</option>
              <option value="personal">Personal</option>
              <option value="office">Office</option>
              <option value="finance">Finance</option>
            </select>
            <br />

            <label htmlFor="">Enter Priority</label>
            <select 
               className="w-full p-3 border rounded-lg" required
              value={todo.priority} onChange={(e) => setTodo({ ...todo, priority: e.target.value })}
            >
              <option value="">Select</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
             
            </select>
            <br />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg"
            >Add Todo
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddTodo