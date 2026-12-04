import React from 'react';
import './MobileApps.css';
import { Modal } from 'react-bootstrap';
import { getMobileApps } from '../../services/mobile.service';
import { Fade, Zoom } from '../../components/ScrollReveal';

export default class MobileApps extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            selectedApp: 0,
            imageStartIndex: 0,
            imageMoveDirection: 0,
            modalImage: null,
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
                    onClick={() => this.setState({
                        selectedApp: index,
                        imageStartIndex: 0,
                        imageMoveDirection: 0
                    })}
                    aria-label={`Mostrar ${app.name}`}
                    aria-pressed={this.state.selectedApp === index}
                >
                    <img src={app.icon} alt="" />
                </button>
            </Zoom>
        ));
    }

    moveImage = (direction) => {
        const app = this.state.mobileApps[this.state.selectedApp];
        const images = Array.isArray(app?.images) ? app.images : [];

        if (images.length <= 1) {
            return;
        }

        this.setState(({ imageStartIndex }) => ({
            imageStartIndex: (imageStartIndex + direction + images.length) % images.length,
            imageMoveDirection: direction
        }));
    }

    getAppScreenshots = (app) => {
        const images = Array.isArray(app.images) ? app.images : [];

        if (images.length === 0) {
            return null;
        }

        const canNavigate = images.length > 3;
        const hasResponsiveControls = images.length > 1 && !canNavigate;
        const visibleImages = Array.from(
            { length: Math.min(images.length, 3) },
            (_, offset) => {
                const index = (this.state.imageStartIndex + offset) % images.length;
                return { src: images[index], index };
            }
        );

        return (
            <div
                className={`mobile-app-gallery${canNavigate ? ' has-controls' : ''}${hasResponsiveControls ? ' has-responsive-controls' : ''}${images.length >= 3 ? ' has-three-or-more-images' : ''}`}
                role="region"
                aria-label={`${app.name} screenshots`}
                aria-roledescription="carousel"
            >
                {(canNavigate || hasResponsiveControls) && (
                    <button
                        type="button"
                        className={`mobile-app-gallery-control${hasResponsiveControls ? ' responsive-only' : ''}`}
                        onClick={() => this.moveImage(-1)}
                        aria-label="Imagen anterior"
                    >
                        <span aria-hidden="true">‹</span>
                    </button>
                )}
                <div
                    key={this.state.imageStartIndex}
                    className={`mobile-app-carousel-images${this.state.imageMoveDirection > 0 ? ' slide-forward' : this.state.imageMoveDirection < 0 ? ' slide-backward' : ''}`}
                    aria-live="polite"
                >
                    {visibleImages.map(({ src, index }) => (
                        <div className="mobile-app-image-frame" key={`${src}-${index}`}>
                            <button
                                type="button"
                                className="mobile-app-image-trigger"
                                onClick={() => this.setState({
                                    modalImage: {
                                        src,
                                        title: app.name,
                                        alt: `${app.name} screenshot ${index + 1}`
                                    }
                                })}
                                aria-label={`Ampliar ${app.name} screenshot ${index + 1}`}
                            >
                                <img
                                    src={src}
                                    alt=""
                                    loading="lazy"
                                />
                            </button>
                        </div>
                    ))}
                </div>
                {(canNavigate || hasResponsiveControls) && (
                    <button
                        type="button"
                        className={`mobile-app-gallery-control${hasResponsiveControls ? ' responsive-only' : ''}`}
                        onClick={() => this.moveImage(1)}
                        aria-label="Siguiente imagen"
                    >
                        <span aria-hidden="true">›</span>
                    </button>
                )}
            </div>
        );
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
            <>
            <section id="mobile-apps">
                <div className="container">
                    <div className="title-text">
                        <Fade direction="left">
                            <label>Mobile <span>apps</span></label>
                        </Fade>
                    </div>

                    {selectedApp && (
                        <Fade>
                            <div
                                key={selectedApp.id}
                                className={`selected-app${selectedApp.images?.length ? ' has-images' : ''}`}
                            >
                                <img className="selected-app-icon" src={selectedApp.icon} alt={`${selectedApp.name} icon`} />
                                <div className="selected-app-info">
                                    <h2>{selectedApp.name}</h2>
                                    <p>{selectedApp.description}</p>
                                    {this.buttons(selectedApp)}
                                </div>
                                {this.getAppScreenshots(selectedApp)}
                            </div>
                        </Fade>
                    )}

                    <div className="app-icon-list" aria-label="Selecciona una aplicación">
                        {this.getAppIcons()}
                    </div>
                </div>
            </section>
            <Modal
                show={Boolean(this.state.modalImage)}
                onHide={() => this.setState({ modalImage: null })}
                size="xl"
                centered
                className="mobile-app-image-modal"
                aria-labelledby="mobile-app-image-modal-title"
            >
                <Modal.Header closeButton>
                    <Modal.Title id="mobile-app-image-modal-title">
                        {this.state.modalImage?.title}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {this.state.modalImage && (
                        <img
                            src={this.state.modalImage.src}
                            alt={this.state.modalImage.alt}
                        />
                    )}
                </Modal.Body>
            </Modal>
            </>
        );
    }
}
