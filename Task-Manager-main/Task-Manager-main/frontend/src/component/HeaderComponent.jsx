import React from 'react';
import logo from '../assets/logo.svg';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { isUserLoggedIn, logout } from '../service/AuthApiService';
import './HeaderComponent.css';

const HeaderComponent = () => {
    const isAuth = isUserLoggedIn();
    const username = sessionStorage["username"];
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/login');
    }

    return (
        <header className="navbar-container">
            <div className="navbar-inner">
                <Link to="/" className="navbar-logo">
                    <img src={logo} alt="Logo" className="logo-img" />
                    <span className="logo-text">TASK MANAGER</span>
                </Link>

                <div className="navbar-right">
                    {isAuth && (
                        <div className="user-info">
                            <span role="img" aria-label="user">👤</span>
                            <strong>Hi, {username}</strong>
                        </div>
                    )}
                    <header className="heade">
                        {/* <div className="logo">Deszone.net</div> */}




                        <ul className="nav-links">
                            {!isAuth && (
                                <>
                                    {/* <li><NavLink to="/create-account">Create Account</NavLink></li> */}
                                    
                                    <nav className="nav-links">
                                        <a href="/">Home</a>
                                        {/* <a href="/" className="activ">About us</a> */}
                                        <li><NavLink to="/aboutUs">About us</NavLink></li>
                                        <li><NavLink to="/contactUs">Contact Us</NavLink></li>
                                        {/* <a href="/">Read more</a> */}
                                        {/* <a href="/">Contact us</a> */}
                                    </nav>
                                    <li><NavLink to="/login">Login</NavLink></li>
                                </>
                            )}
                            {isAuth && (
                                <>
                                    <li><NavLink to="/events">Events</NavLink></li>
                                    <li><NavLink to="/history">Task History</NavLink></li>
                                    <li><NavLink to="/" onClick={handleLogout}>Logout</NavLink></li>
                                </>
                            )}
                        </ul>
                    </header>
                </div>
            </div>
        </header>
    );
};

export default HeaderComponent;
