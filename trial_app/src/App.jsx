import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from '../src/pages/Home/Home'
import Menu from './pages/Menu/Menu';
import Orders from '../src/pages/Orders/Orders'
import RoleSelection from './pages/RoleSelection/RoleSelection'
import Reserve from './pages/Reserve/Reserve';


function App() {

  return (
    <div>
      
        <Routes>
          <Route
            path = '/'
            element={<RoleSelection/>}
          />
          <Route
          path = '/home'
          element={<Home/>}
           />
          <Route path="/menu" element={<Menu />} />
          <Route
          path = '/orders'
          element={<Orders/>}
           />
           <Route
          path = '/reserve'
          element={<Reserve/>}
           />
        </Routes>
      
    </div>
  )
}

export default App
