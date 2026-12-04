import React from 'react';
import { Link } from 'react-router-dom';
import './Error.css';
import ghost from '../images/ghost.png';

export default function Error() {
    return (<>
        <div class="error-page">
            <div class="error-container">
                <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 text-center">
                        <span class="title-one">Sorry!</span>
                    </div>    
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 text-center">
                        <span class="title-two">Page not found.</span>
                    </div>    
                </div>

                <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 text-center">
                        <img src={ghost} alt="ghost" className="notfound-img" />
                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 text-center">
                        <Link to="/" className="btn">Home page</Link>
                    </div>
                </div>
            </div>
        </div>
    </>)
}
