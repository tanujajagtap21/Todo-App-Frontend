import { BrowserRouter, Routes, Route } from "react-router-dom";

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {signup, signin} from './services/auth.service'
import {addTodo, fetchTodos} from './services/todo.service'
import Signup from './COMPONENT/Signup'
import Signin from './COMPONENT/Signin'
import AddTodo from './COMPONENT/AddTodo'
import AllTodos from './COMPONENT/AllTodos'


function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Login page */}
        <Route path="/" element={<Signin />} />
        <Route path="/signin" element={<Signin />} />

        {/* Register page */}
        <Route path="/signup" element={<Signup />} />

        {/* Todo pages */}
        <Route path="/todos" element={<AllTodos />} />
        <Route path="/add-todo" element={<AddTodo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
