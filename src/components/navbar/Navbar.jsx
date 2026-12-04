import React, { useState } from 'react';
import './Navbar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);
    const [selected, setSelected] = useState('home');

    const handleMobileMenu = () => setOpenMenu(!openMenu);
    const closeMobileMenu = (menu) => {
        setOpenMenu(false);
        setSelected(menu);
    }

    window.addEventListener('scroll', ev => {
        let navLinks = document.querySelectorAll('.navbar ul li a');
        let fromTop = window.scrollY;
    
        navLinks.forEach(link => {
            let section = document.querySelector(link.hash);
            if (section.offsetTop <= fromTop + 350 && section.offsetTop + section.offsetHeight > fromTop + 350) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    });

    return (<>
        <nav className="navbar">
            <div className="navbar-container">
                <div className="logo">
                    <a href="#home" onClick={() => closeMobileMenu('home')}>
                        <span>Gerardo <span className="yellow">Ciprés</span></span>
                    </a>
                </div>

                <div className={openMenu ? "nav-menu active" : "nav-menu"}>
                    <ul>
                        <li>
                            <a href="#home" onClick={() => closeMobileMenu('home')} className={selected === 'home' ? "active": ""}>
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#about" onClick={() => closeMobileMenu('about')} className={selected === 'about' ? "active": ""}>
                                About
                            </a>
                        </li>
                        <li>
                            <a href="#mobile-apps" onClick={() => closeMobileMenu('mobile-apps')} className={selected === 'mobile-apps' ? "active": ""}>
                                Mobile Apps
                            </a>
                        </li>
                        <li>
                            <a href="#games" onClick={() => closeMobileMenu('games')} className={selected === 'games' ? "active": ""}>
                                Games
                            </a>
                        </li>
                        <li>
                            <a href="#web-apps" onClick={() => closeMobileMenu('web')} className={selected === 'web' ? "active": ""}>
                                Web Apps
                            </a>
                        </li>
                        <li>
                            <a href="#api-projects" onClick={() => closeMobileMenu('api')} className={selected === 'api' ? "active": ""}>
                                Other
                            </a>
                        </li>
                        <li>
                            <a href="#contact" onClick={() => closeMobileMenu('contact')} className={selected === 'contact' ? "active": ""}>
                                Contact
                            </a>
                        </li>
                    </ul>

                </div>
                <div className="menu-icon">
                    <FontAwesomeIcon className="burger-icon" icon={openMenu ? faTimes : faBars} onClick={handleMobileMenu} />
                </div>
            </div>
        </nav>
    </>)
}
