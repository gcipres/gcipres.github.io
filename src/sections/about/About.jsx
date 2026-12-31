import React from 'react';
import './About.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faCertificate, faLaptopCode, faMedal, faMobileAlt, faGamepad } from '@fortawesome/free-solid-svg-icons';
import { Fade, Slide } from '../../components/ScrollReveal';

export default function About() {
    return (<>
        <section id="about">
            <div className="container">
                <div className="title-text">
                    <Fade direction="left">
                        <label><span>About</span> me</label>
                    </Fade>
                </div>

                <div className="row">
                    <Slide direction="up" className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                        <div className="card-about">
                            <div className="about-text">
                                <p className="about-text">Passionate about software development.</p>
                                <p className="about-text">My goal is to make people's lives easier through software that helps with daily tasks.</p>
                                <p className="about-text">Visit my <a className="linkedin-page text-yellow" href="https://www.linkedin.com/in/gerardocipres/" target="_blank" rel="noopener noreferrer">LinkedIn</a> profile for more details or download my resume.</p>
                            </div>
                        </div>
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 text-center">
                            <a href="../resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-downloadresume" download>Download resume</a>
                        </div>
                    </Slide>

                    <div className="col-xl-2 col-lg-2 col-md-1 pb-5"></div>

                    <Slide direction="right" className="col-xl-4 col-lg-4 col-md-5 col-sm-12 pb-5">
                        <div className="row experience-information">
                            <div className="col-1">
                                <FontAwesomeIcon icon={faLaptopCode} className="icon" />
                            </div>
                            <div className="col-11">
                                <p className="">+12 yoe software developer</p>
                            </div>
                        </div>
                        <div className="row experience-information">
                            <div className="col-1">
                                <FontAwesomeIcon icon={faBriefcase} className="icon" />
                            </div>
                            <div className="col-11">
                                <p className="">+40 projects</p>
                            </div>
                        </div>
                        <div className="row experience-information">
                            <div className="col-1">
                                <FontAwesomeIcon icon={faMobileAlt} className="icon" />
                            </div>
                            <div className="col-11">
                                <p className="">18 mobile apps in google play</p>
                            </div>
                        </div>
                        <div className="row experience-information">
                            <div className="col-1">
                                <FontAwesomeIcon icon={faGamepad} className="icon" />
                            </div>
                            <div className="col-11">
                                <p className="">11 mobile games in google play</p>
                            </div>
                        </div>
                        <div className="row experience-information">
                            <div className="col-1">
                                <FontAwesomeIcon icon={faMedal} className="icon" />
                            </div>
                            <div className="col-11">
                                <p className="">4 Programming contests</p>
                            </div>
                        </div>
                        <div className="row experience-information">
                            <div className="col-1">
                                <FontAwesomeIcon icon={faCertificate} className="icon" />
                            </div>
                            <div className="col-11">
                                <p className="">+20 Courses & Certifications</p>
                            </div>
                        </div>
                    </Slide>
                </div>
            </div>
        </section>
    </>)
}
