import { Routes,Route } from 'react-router-dom'
import './App.css'
import Room from './components/Room'
import Home from './components/Home'
import Signup from './components/Signup'
import Login from './components/Login'

function App() {
  

  return (
    
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/room" Component={Room} />
        <Route path="/signup" Component={Signup} />
        <Route path="/Login" Component={Login} />
      </Routes>
    
  )
}

export default App
