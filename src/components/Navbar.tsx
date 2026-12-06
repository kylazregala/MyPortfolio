import { NavLink } from "react-router-dom";

function Navbar() {
  return (

    <nav> 
        <strong>Kyla Mae Regala</strong>

        <div>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contacts</NavLink>
            <NavLink to="/guestbook">GuestBook</NavLink>
        </div>
    </nav>
  )
}

export default Navbar;
