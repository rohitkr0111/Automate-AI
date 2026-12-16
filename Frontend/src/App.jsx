import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import { me } from './features/auth.js'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData } from './redux/userSlice.js'
import Home from './pages/Home.jsx'
import Agents from './pages/Agents.jsx'
import Integration from './pages/Integration.jsx'
import CreateAgent from './pages/CreateAgent.jsx'
import { setAgents, setAgentsLoading } from './redux/agentSlice.js'
import { getAllAgents } from './features/agent.js'


function App (){
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchAgents = async () => {
      dispatch(setAgentsLoading(true));
      try {
        const data = await getAllAgents();
        dispatch(setAgents(data));
        dispatch(setAgentsLoading(false));
        console.log(data)
      } catch (error) {
        dispatch(setAgentsLoading(false));
        console.error(error);
      } 
    };



    const fetchUser = async () => {
      try {
        const data = await me();
        dispatch(setUserData(data?.user ?? null));
      } catch (error) {
        console.error(error);
      }
    };

    fetchAgents();
    fetchUser();
  }, [dispatch]);
  const userData= useSelector((state) => state.user.userData);
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={userData?<Navigate to={"/" }/>:<Login/>} />
        <Route path="/" element={userData?<Home/>:<Navigate to={"/login" }/>} />
        <Route path="/agents" element={userData?<Agents/>:<Navigate to={"/login" }/>} />
        <Route path="/integration" element={userData?<Integration/>:<Navigate to={"/login" }/>} />
        <Route path="/agents/new" element={userData?<CreateAgent/>:<Navigate to={"/login" }/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
