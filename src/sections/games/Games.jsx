import React from 'react';
import './Games.css';
import { getGames } from '../../services/games.service';
import { Fade, Zoom } from '../../components/ScrollReveal';

export default class Games extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            selectedGame: 0,
            games: []
        }
    }

    componentDidMount() {
        getGames()
            .then(games => this.setState({ games }));
    }

    getGameIcons() {
        return this.state.games.map((game, index) => (
            <Zoom key={game.id || index}>
                <button
                    type="button"
                    className={`app-icon-option${this.state.selectedGame === index ? ' selected' : ''}`}
                    onClick={() => this.setState({ selectedGame: index })}
                    aria-label={`Mostrar ${game.name}`}
                    aria-pressed={this.state.selectedGame === index}
                >
                    <img src={game.icon} alt="" />
                </button>
            </Zoom>
        ));
    }

    buttons(game) {
        return (
            <div className="game-actions">
                <a href={game.url} className="play-btn">
                    Play
                </a>
                {
                    game.google
                    &&
                    <a href={game.google} className="btn-googleplay" target="_blank" rel="noopener noreferrer" aria-label={`${game.name} en Google Play`}><div></div></a>
                }
                {
                    game.apple
                    &&
                    <a href={game.apple} className="btn-apple" target="_blank" rel="noopener noreferrer" aria-label={`${game.name} en App Store`}><div></div></a>
                }
                {
                    game.huawei
                    &&
                    <a href={game.huawei} className="btn-huawei" target="_blank" rel="noopener noreferrer" aria-label={`${game.name} en Huawei AppGallery`}><div></div></a>
                }
            </div>
        );
    }

    render() {
        const selectedGame = this.state.games[this.state.selectedGame];

        return (
            <section id="games">
                <div className="container">
                    <div className="title-text">
                        <Fade direction="left">
                            <label>Video <span>games</span></label>
                        </Fade>
                    </div>

                    {selectedGame && (
                        <Fade>
                            <div key={selectedGame.id} className="selected-app">
                                <img className="selected-app-icon" src={selectedGame.icon} alt={`${selectedGame.name} icon`} />
                                <div className="selected-app-info">
                                    <h2>{selectedGame.name}</h2>
                                    <p>{selectedGame.description}</p>
                                    {this.buttons(selectedGame)}
                                </div>
                            </div>
                        </Fade>
                    )}

                    <div className="app-icon-list" aria-label="Selecciona un juego">
                        {this.getGameIcons()}
                    </div>
                </div>
            </section>
        );
    }
}
