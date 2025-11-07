import './App.css';
import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Signup from './components/Signup';
import { useState, createContext } from 'react';
// import StateCard from './pages/StateCard';

const Context = createContext();
function App() {
  const [user, setUser] = useState(null);

  return (
    <Context.Provider value={{user, setUser}}> 
    <Routes>
      <Route path="/signup" element={<Signup/>}/>
      <Route path= "/login" element={<Login/>} />
      <Route path= "/dashboard" element={<Dashboard/>} />
    </Routes>
    </Context.Provider>
  )
}
export {Context}
export default App;