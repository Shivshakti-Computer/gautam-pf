import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="logo">
                <span className="highlight1">
                    <span className="span1">W</span>elcome to the Developer's world 🚀
                </span>
            </div>

            <div className="hamburger">
                <i className="fas fa-bars"></i>
            </div>

            <nav>
                <NavLink to="/" className="nav-link">Home</NavLink>
                <NavLink to="/services" className="nav-link">Services</NavLink>
                <NavLink to="/portfolio" className="nav-link">My Work</NavLink>
                <NavLink to="/contact" className="nav-link btn-book">Contact Me</NavLink>
            </nav>
        </header>
    );
}
