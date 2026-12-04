import React from 'react';
import './Home.css';
import me from '../../images/me.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faInstagram, faGooglePlay, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { Fade, Flip } from '../../components/ScrollReveal';

export default function Home() {
    return (<>
        <section id="home">
            <div className="background-text">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <Flip direction="top">
                                <img src={me} alt="profile" className="profile-img" />
                            </Flip>

                            <Fade direction="left">
                                <div className="social-links">
                                    <a href="https://www.linkedin.com/in/gerardocipres/" target="_blank" rel="noopener noreferrer">
                                        <FontAwesomeIcon icon={faLinkedin} className="social-icon" />
                                    </a>
                                    <a href="https://github.com/gcipres/" target="_blank" rel="noopener noreferrer">
                                        <FontAwesomeIcon icon={faGithub} className="social-icon" />
                                    </a>
                                    <a href="https://play.google.com/store/apps/developer?id=iPapps" target="_blank" rel="noopener noreferrer">
                                        <FontAwesomeIcon icon={faGooglePlay} className="social-icon" />
                                    </a>
                                    <a href="https://twitter.com/_gcipres" target="_blank" rel="noopener noreferrer">
                                        <FontAwesomeIcon icon={faXTwitter} className="social-icon" />
                                    </a>
                                    <a href="https://www.instagram.com/_gcipres/" target="_blank" rel="noopener noreferrer">
                                        <FontAwesomeIcon icon={faInstagram} className="social-icon" />
                                    </a>
                                    {/* <a href="https://www.facebook.com/gerardocipres/" target="_blank" rel="noopener noreferrer">
                                        <FontAwesomeIcon icon={faFacebook} className="social-icon" />
                                    </a> */}
                                </div>
                            </Fade>

                            <Flip direction="bottom">
                                <label className="profession-text">I'm <span>Software Engineer</span></label>
                            </Flip>
                            <Fade direction="right">
                                <p className="welcome-text">Welcome to my Website</p>
                            </Fade>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>)
}
