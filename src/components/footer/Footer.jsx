import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGooglePlay, faInstagram, faLinkedin, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
    return (<>
        <footer className="footer-main">
            <div className="container">
                <div className="social text-center my-auto">
                    <a href="https://www.linkedin.com/in/gerardocipres/" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faLinkedin} className="icon" />
                    </a>
                    <a href="https://github.com/gcipres/" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faGithub} className="icon" />
                    </a>
                    <a href="https://play.google.com/store/apps/developer?id=iPapps" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faGooglePlay} className="icon" />
                    </a>
                    <a href="https://twitter.com/_gcipres" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faXTwitter} className="icon" />
                    </a>
                    <a href="https://www.instagram.com/_gcipres/" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faInstagram} className="icon" />  
                    </a>
                    {/* <a href="https://www.facebook.com/gerardocipres/" target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={faFacebook} className="icon" />
                    </a> */}
                </div>
            </div>
        </footer>
    </>)
}
