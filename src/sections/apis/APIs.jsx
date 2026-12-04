import React from 'react';
import './APIs.css';
import { getAPIs } from '../../services/apis.service';
import { Fade, Zoom } from '../../components/ScrollReveal';

export default class APIs extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            apis: []
        }
    }

    componentDidMount() {
        getAPIs()
            .then(apis => this.setState({ apis: apis }))
    }

    getAppsData = () => {
        let data = [];

        this.state.apis.forEach((app, index) => {
            data.push(
                <Zoom key={index} className="col-12 col-md-6 col-lg-4">
                    <div className="card-projects">
                        <div className="projects-text">
                            <h5>{app.name}</h5>
                            {this.getImageData(app)}
                            <p>{app.description}</p>
                            <span>
                                <a href={app.url} className="visit-website-btn" target="_blank" rel="noopener noreferrer">
                                    <span>{'Github'}</span>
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
                <img loading='lazy' className="img-api" src={img} alt={`img${index}`} key={index} />
            );
        })

        return (<>{data}</>);
    }

    render() {
        return (<>
            <section id="api-projects">
                <div className="container">
                    <div className="title-text">
                        <Fade direction="left">
                            <label><span>Other </span>projects</label>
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
