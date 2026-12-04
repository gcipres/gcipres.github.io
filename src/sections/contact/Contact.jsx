import React from 'react';
import './Contact.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import emailjs from '@emailjs/browser';
import { Fade } from '../../components/ScrollReveal';

export default class Contact extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            sending: false,
            clickSend: false,
            responseMessage: undefined,
            name: '',
            email: '',
            subject: '',
            message: ''
        }
    }
    

    send = () => {     
        this.setState({clickSend: true});   
        if (this.state.name === undefined || this.state.name === '') {
            return;
        }

        if (this.state.email === undefined || this.state.email === '') {
            return;
        }

        if (this.state.subject === undefined || this.state.subject === '') {
            return;
        }

        if (this.state.message === undefined || this.state.message === '') {
            return;
        }

        this.setState({
            successMsg: undefined,
            errorMsg: undefined,
            sending: true
        });

        emailjs.init({ publicKey: "ZP5bXwfsBGybCEb-E" });

        emailjs.send('service_bw3agrf', 'template_06n6s7m', this.state)
        .then(resp => {
            console.log(resp);
            this.setState({successMsg: 'Your message has been sent, I will get in touch as soon as possible.', sending: false});
        }).catch(err => {
            console.error(err);
            this.setState({errorMsg: 'A problem has occurred, please contact me through my social networks or send me an email directly at gcipgcu@gmail.com, Thank you!', sending: false});
        });
    }

    handleForm = (ev) => {
        this.setState({[ev.target.name]: ev.target.value});
    }

    render() {    
        return (<>
            <section id="contact">
                <div className="container">
                    <div className="title-text">
                        <Fade direction="left">
                            <label><span>Contact </span>me!</label>
                        </Fade>
                    </div>
    
                    <div className="data">
                        <Fade direction="up">
                            <div id="contactForm" name="sentMessage" noValidate="novalidate">
                                <div className="card-contact-form">
                                    <div className="buttons">
                                        <div className="closeBtn"></div>
                                        <div className="minimizeBtn"></div>
                                        <div className="maximizeBtn"></div>
                                    </div>
                                    <div className="row">
                                        <div className="form-group col-md-6">
                                            <input className="form-control" id="name" type="text" placeholder="Name *" name="name" value={this.state.name} onChange={ev => this.handleForm(ev)} />
                                            <p className="help-block text-danger">{this.state.clickSend && this.state.name.length === 0 ? 'Field required': ''}</p>
                                        </div>
                                        <div className="form-group col-md-6">
                                            <input className="form-control" id="email" type="email" placeholder="E-mail *" name="email" value={this.state.email} onChange={ev => this.handleForm(ev)} />
                                            <p className="help-block text-danger">{this.state.clickSend && this.state.email.length === 0 ? 'Field required': ''}</p>
                                        </div>
                                        <div className="form-group col-md-12">
                                            <input className="form-control" id="subject" type="text" placeholder="Subject *" name="subject" value={this.state.subject} onChange={ev => this.handleForm(ev)} />
                                            <p className="help-block text-danger">{this.state.clickSend && this.state.subject.length === 0 ? 'Field required': ''}</p>
                                        </div>
                                        <div className="form-group col-md-12">
                                            <textarea className="form-control" id="message" placeholder="Message *" name="message" value={this.state.message} onChange={ev => this.handleForm(ev)} cols="30" rows="10"></textarea>
                                            <p className="help-block text-danger">{this.state.clickSend && this.state.message.length === 0 ? 'Field required': ''}</p>
                                        </div>
                                    </div>
        
                                    <div className="text-center">
                                        {
                                            this.state.successMsg ?
                                            <div className="alert alert-success" role='alert' aria-label='Close'>
                                                    {this.state.successMsg}
                                                </div>: null
                                        }
                                        {
                                            this.state.errorMsg ?
                                                <div className="alert alert-danger" role='alert' aria-label='Close'>
                                                    {this.state.errorMsg}
                                                </div>: null
                                        }
                                        <button onClick={this.send} id="sendMessageButton" className="button btn_sendmessage">
                                            {
                                                this.state.sending ?
                                                    <FontAwesomeIcon icon={faSpinner} className="faSpinner" /> :
                                                    <>Send message</>
                                            }
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Fade>
                    </div>
                </div>
            </section>
        </>)
    }
}
