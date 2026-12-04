import React from 'react';
import './WebApps.css';
import { getWebApps } from '../../services/web.service';
import { Carousel } from 'react-bootstrap';
import { Fade, Zoom } from '../../components/ScrollReveal';

export default class WebApps extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            webApps: []
        }
    }

    componentDidMount() {
        getWebApps()
            .then(webapps => this.setState({webApps: webapps}))
    }

    getAppsData = () => {
        let data = [];

        this.state.webApps.forEach((app, index) => {
            data.push(
                <Zoom key={index} className="col-12 col-md-6 col-lg-4">
                    <div className="card-projects">
                        <div className="projects-text">
                            {this.getImageData(app)}
                            <p>{app.description}</p>
                            <span>
                                <a href={app.url} className="visit-website-btn" target="_blank" rel="noopener noreferrer">
                                    <span>{ app.demo ? 'Demo' : 'Website' }</span>
                                </a>
                            </span>
                        </div>
                    </div>
                </Zoom>
            );
        })

        return data;
    }

    getImageData = (app) => {
        let data = [];

        app.images.forEach((img, index) => {
            data.push(
                <Carousel.Item key={index}>
                    <img loading='lazy' className="img-carousel" src={img} alt={`img${index}`} />
                </Carousel.Item>
            );
        })

        return (<Carousel interval={null}>{data}</Carousel>);
    }    

    render() {
        return (<>
            <section id="web-apps">
                <div className="container">
                    <div className="title-text">
                        <Fade direction="left">
                            <label><span>Web </span>apps</label>
                        </Fade>
                    </div>
    
                    <div className="row">
                        {this.getAppsData()}
                    </div>
                </div>
            </section>
        </>);
    }
}
