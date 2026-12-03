import Signup from './pages/Signup.jsx';
import Login from './Pages/Login.jsx';
import './App.css';
import {Routes, Route} from 'react-router-dom';
// import Home from './pages/Home.jsx';

function App() {


  return (
    <>
    <Routes>
    <Route path="/" element={<Signup/>}></Route>
    <Route path="/login" element={<Login/>}></Route>
    {/* <Route path="/home" element={<Home/>}></Route> */}
    
      
    </Routes>
          </>
  )
}

export default App
