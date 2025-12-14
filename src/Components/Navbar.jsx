
import {Link} from "react-router-dom"
import "./css/Navbar.css"
import image from "../assets/logo.jpg";



function Navbar() {
  return (
    <div className="navbar">
     {/* <h1 className="navbar-heading">Movies...</h1> */}
     <img src={image} alt="No Logi" />
      <Link to="/company" >Company</Link>

    </div>
  )
}

export default Navbar
