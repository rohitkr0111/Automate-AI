import React, { useEffect} from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import { me } from './features/auth.js'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData } from './redux/userSlice.js'
import Home from './pages/Home.jsx'

function App (){
  const dispatch = useDispatch()
  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await me();
        dispatch(setUserData(data.user));
          
      } catch (error) {
        console.error(error);
      }
    };

    fetch();
  }, []);
  const userData= useSelector((state) => state.user.userData);
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={userData?<Navigate to={"/" }/>:<Login/>} />
        <Route path="/" element={userData?<Home/>:<Navigate to={"/login" }/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App