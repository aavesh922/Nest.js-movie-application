

import './App.css'
import SignUp from './Components/SignUp'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from './Components/Login';
import OmdbMovies from './Components/Movie';
import Company from "./Components/Company"




function App() {
  return (
    <div>
        <BrowserRouter>
          <Routes>
          <Route path="/" element={<SignUp/>}/>
          <Route  path ="/movies" element={ <OmdbMovies />}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/company" element={<Company/>}/>
          </Routes>
        </BrowserRouter>

    
      </div>
    
  )
}

export default App
