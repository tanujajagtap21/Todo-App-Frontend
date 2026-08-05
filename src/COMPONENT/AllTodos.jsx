import React, { useEffect, useState } from 'react'
import { deleteTodo, fetchTodos, updateTodoAPI } from '../services/todo.service';

const AllTodos = () => {
    const [todos, setTodos] = useState([]);
    const [updateTodo, setUpdateTodo] = useState((null))


    const getAllTodos = async () => {
        const data = await fetchTodos();
        setTodos(data);
    }

    const deleteMyTodo = async (id) => {
        await deleteTodo(id);
        getAllTodos();
    }
    const editMyTodo = (id) => {
        setUpdateTodo(id);
        console.log(updateTodo);
    }
    const okTodo = async () => {
        await updateTodoAPI(updateTodo.title, updateTodo.priority, updateTodo.category, updateTodo._id);
        setUpdateTodo(null);
        getAllTodos(null);
    }

    useEffect(() => {
        getAllTodos();
    }, [])
    return (
        <div>
            <table className='w-full border border-gray-300'>
                <thead>
                    <tr>
                        <th className='text-left p-2'>SR.NO.</th>
                        <th className='text-left p-2'>Title</th>
                        <th className='text-left p-2'>Category</th>
                        <th className='text-left p-2'>Priority</th>
                        <th className='text-left p-2'>Completed</th>
                        <th className='text-left p-2'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        todos.length > 0 && todos.map((todo, index) => (
                            <tr key={todo._id}>
                               <td>{index + 1}</td>
                                <td>
                                    {
                                        updateTodo !==null && updateTodo._id== todo._id ?
                                        <input type="text" placeholder='reading a book' className='border p-2  rounded-lg w-1/2' required 
                                            value={updateTodo.title} onChange={(e) => setUpdateTodo({...updateTodo, title: e.target.value})}
                                        /> :
                                            todo.title


                                    }
                                </td>

                                <td>
                                    {
                                       updateTodo !==null && updateTodo._id == todo._id ?
                                            <select className="w-full p-2 border rounded-lg" required 
                                            value={updateTodo.category}  onChange={(e) => setUpdateTodo({...updateTodo, category: e.target.value})}>
                                                <option value="">Select</option>
                                                <option value="personal">Personal</option>
                                                <option value="office">Office</option>
                                                <option value="finance">Finance</option>
                                            </select> :
                                            todo.category

                                    }
                                </td>

                                <td>
                                    {
                                     updateTodo !==null &&updateTodo._id== todo._id ?
                                        <select
                                            className="w-full p-2 border rounded-lg" required 
                                            value={updateTodo.priority}  onChange={(e) => setUpdateTodo({...updateTodo, priority: e.target.value})}>
                                            <option value="">Select</option>
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>

                                        </select>:
                                        todo.priority
                                    }

                                </td>
                               
                                <td style={{ color: todo.isCompleted ? 'green' : 'red' }}> {todo.isCompleted ? "Completed" : "Pending"} </td>
                                <td>
                                    {
                                    updateTodo !==null && updateTodo._id == todo._id ? <>
                                     <button className='bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-md m-2'
                                        onClick={okTodo}
                                    >OK</button>
                                    <button className='bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-md m-2'
                                        onClick={() => setUpdateTodo(null)}
                                    >Cancel</button> </>:


                                    <><button className='bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-md m-2'
                                        onClick={() => editMyTodo(todo)}
                                    >Edit</button>
                                    <button className='bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-md m-2'
                                        onClick={() => deleteMyTodo(todo._id)}
                                    >Delete</button></>

                                }
                                </td>
                            </tr>


                        ))


                    }

                </tbody>

            </table>
        </div>
    )
}

export default AllTodos