import React from 'react';
import './MobileApps.css';
import { getMobileApps } from '../../services/mobile.service';
import { Fade, Zoom } from '../../components/ScrollReveal';

export default class MobileApps extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            selectedApp: 0,
            mobileApps: []
        }
    }

    componentDidMount() {
        getMobileApps()
            .then(mobileApps => this.setState({ mobileApps }));
    }

    getAppIcons() {
        return this.state.mobileApps.map((app, index) => (
            <Zoom key={app.id || index}>
                <button
                    type="button"
                    className={`app-icon-option${this.state.selectedApp === index ? ' selected' : ''}`}
                    onClick={() => this.setState({ selectedApp: index })}
                    aria-label={`Mostrar ${app.name}`}
                    aria-pressed={this.state.selectedApp === index}
                >
                    <img src={app.icon} alt="" />
                </button>
            </Zoom>
        ));
    }

    buttons = (app) => (
        <div className="app-store-buttons">
            {
                app.google
                &&
                <a href={app.google} className="btn-googleplay" target="_blank" rel="noopener noreferrer" aria-label={`${app.name} en Google Play`}><div></div></a>
            }
            {
                app.huawei
                &&
                <a href={app.huawei} className="btn-huawei" target="_blank" rel="noopener noreferrer" aria-label={`${app.name} en Huawei AppGallery`}><div></div></a>
            }
            {
                app.apple
                &&
                <a href={app.apple} className="btn-apple" target="_blank" rel="noopener noreferrer" aria-label={`${app.name} en App Store`}><div></div></a>
            }
        </div>
    )

    render() {
        const selectedApp = this.state.mobileApps[this.state.selectedApp];

        return (
            <section id="mobile-apps">
                <div className="container">
                    <div className="title-text">
                        <Fade direction="left">
                            <label>Mobile <span>apps</span></label>
                        </Fade>
                    </div>

                    {selectedApp && (
                        <Fade>
                            <div key={selectedApp.id} className="selected-app">
                                <img className="selected-app-icon" src={selectedApp.icon} alt={`${selectedApp.name} icon`} />
                                <div className="selected-app-info">
                                    <h2>{selectedApp.name}</h2>
                                    <p>{selectedApp.description}</p>
                                    {this.buttons(selectedApp)}
                                </div>
                            </div>
                        </Fade>
                    )}

                    <div className="app-icon-list" aria-label="Selecciona una aplicación">
                        {this.getAppIcons()}
                    </div>
                </div>
            </section>
        );
    }
}
